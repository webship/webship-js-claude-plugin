# @webship-js/phpmyadmin-steps

> Source: @webship-js/phpmyadmin-steps 2.0.0 (npm, MIT), https://github.com/webship/phpmyadmin-steps. Generated 2027-01-01 by scripts/refresh-knowledge.sh.

## Contents

- Then the results should count 30 rows in all
- Then the results page should show 25 rows
- Then the results should have the columns "id, sku, name, category, price, stock"
- Then the results should have a row with "Iron Pan"
- Then the "price" of the row with "Iron Pan" should be "10.50"
- When I sort the results by "price"
- Then the results should be sorted by "price" ascending
- When I go to the next page of results
- When I filter the rows of the page with "Kite"
- Then the page should show 2 rows
- When I search the table for "Toys" in "category"
- When I run the SQL query "SELECT name, city FROM customers WHERE city = 'Oslo'"
- When I run the SQL query:
- Then I should see the success message "1 row inserted."
- Then I should see the error message "#1064 - You have an error in your SQL syntax"
- Then I should see no error message
- When I insert a row into the "customers" table of the "webship_shop" database with:
- When I edit the row with "Webship test customer" with:
- When I start to delete the row with "Webship test customer"
- When I delete the row with "Webship test customer"
- Then the confirmation should ask "Do you really want to execute"
- When I confirm
- When I browse the table again
- When I go to the server start page
- When I open the "webship_shop" database
- When I open the "products" table of the "webship_shop" database
- When I open the "SQL" tab
- Then I should see the "User accounts" tab
- Then the "SQL" tab should be the current one
- Then the breadcrumb should name the database "webship_shop"
- Then the navigation panel should list the "webship_shop" database
- Then the databases page should list "webship_shop"
- Then the database should have the tables "customers, orders, products"
- Then the table "products" should hold 30 rows
- Then the table should have the columns "id, customer_id, product_id, quantity, ordered_at"
- Then the "price" column should be of the type "decimal(8,2)"
- Then the table should have the index "PRIMARY"
- Given I am a logged in user with the "editor" user
- When I log in as "viewer" with the login form
- When I log in with the username "editor" and the password "Not-the-password-1"
- Then the login should be refused with "Cannot log in to the database server"
- Then I should be logged in
- Then I should be logged in as "editor"
- When I log out
- Then I should see the login form
- When I choose the language "Deutsch - German"
- Then the login form should be headed "Anmeldung"
- When I export the "customers" table of the "webship_shop" database as "CSV"
- When I export the "webship_shop" database as "SQL"
- Then the exported file should be named "customers.csv"
- Then the exported file should contain "Amal Haddad"
- When I import the file "tests/fixtures/import.sql" into the "webship_shop" database
- When I drop the "webship_test_import" table
- Then the user accounts should list "editor"
- Then the account "viewer" should have the global privileges "USAGE"
- Then the account "viewer" should have the privileges "SELECT, SHOW VIEW" on the "webship_shop" database
- When I try to change my password to "New-pass-1" retyped as "New-pass-2"
- Then the password change should be refused with "The passwords aren't the same!"

Cucumber step definitions for the web database manager, a pack for webship-js (Playwright and Cucumber): the cookie login form and its refusals, databases, tables and tabs as the privileges of an account allow, browsing rows (columns, cells, sorting, pages, the quick filter, the search form), running SQL and the server's refusals, inserting, editing and deleting rows with their confirmation, export and import, and the user accounts and their privileges. What a scenario makes is removed at its end.

- Install: `npm install --save-dev @webship-js/phpmyadmin-steps`
- npm: https://www.npmjs.com/package/@webship-js/phpmyadmin-steps
- Source: https://github.com/webship/phpmyadmin-steps
- Docs: https://webship.co/docs/webship-js/2.0.x
- Load it: add `'node_modules/@webship-js/phpmyadmin-steps/tests/step-definitions/*.steps.js'` to `require` in cucumber.js, after the webship-js steps (the pack's README has the details).

## Steps (58)

### Then the results should count 30 rows in all

The result says how many rows the query found in all ("Showing rows 0 - 24 (30 total ...").

```gherkin
Then the results should count 30 rows in all
Then the results should count 12 rows in all
And the results should count 1 row in all
Then the results should count 7 rows in all
And the results should count 5 rows in all
```

Pattern: `/^the results should count (\d+) rows? in all$/`

### Then the results page should show 25 rows

The page of the results shows a number of rows (25 a page by default).

```gherkin
Then the results page should show 25 rows
Then the results page should show 5 rows
And the results page should show 1 row
Then the results page should show 12 rows
And the results page should show 7 rows
```

Pattern: `/^the results page should show (\d+) rows?$/`

### Then the results should have the columns "id, sku, name, category, price, stock"

The result grid has the given columns, in their order.

```gherkin
Then the results should have the columns "id, sku, name, category, price, stock"
Then the results should have the columns "name, city"
And the results should have the columns "total"
Then the results should have the columns "id, name, email, city, created_at"
And the results should have the columns "category, products, stock"
```

Pattern: `/^the results should have the columns "([^"]*)"$/`

### Then the results should have a row with "Iron Pan"

A row of the result grid holds (or no row holds) a text in one of its cells.

```gherkin
Then the results should have a row with "Iron Pan"
Then the results should not have a row with "Webship test customer"
And the results should have a row with "Dina Moreau"
Then the results should have a row with "Oslo"
And the results should not have a row with "Webship test product"
```

Pattern: `/^the results should( not)* have a row with "([^"]*)"$/`

### Then the "price" of the row with "Iron Pan" should be "10.50"

A cell of the result grid: the value of a column in the row that holds a text.

```gherkin
Then the "price" of the row with "Iron Pan" should be "10.50"
Then the "city" of the row with "Dina Moreau" should be "Oslo"
And the "stock" of the row with "K-018" should be "31"
Then the "author" of the row with "Five Bridges" should be "Ines Varga"
And the "city" of the row with "Webship test customer" should be "Bergen"
```

Pattern: `/^the "([^"]*)" of the row with "([^"]*)" should be "([^"]*)"$/`

### When I sort the results by "price"

Sort the result grid by a column: a click on its heading (a second click turns the order round). The page loads the rows again in that order.

```gherkin
When I sort the results by "price"
When we sort the results by "name"
And I sort the results by "stock"
When I sort the results by "city"
Then I sort the results by "price"
```

Pattern: `/^(I |we )*sort the results by "([^"]*)"$/`

### Then the results should be sorted by "price" ascending

The rows of the page of results are in order of a column (numbers as numbers, the rest as text).

```gherkin
Then the results should be sorted by "price" ascending
Then the results should be sorted by "price" descending
And the results should be sorted by "name" ascending
Then the results should be sorted by "stock" descending
And the results should be sorted by "city" ascending
```

Pattern: `/^the results should be sorted by "([^"]*)" (ascending|descending)$/`

### When I go to the next page of results

Go to the next or the previous page of results, or the first or the last, with the buttons above the grid.

```gherkin
When I go to the next page of results
When we go to the previous page of results
And I go to the last page of results
When I go to the first page of results
Then I go to the next page of results
```

Pattern: `/^(I |we )*go to the (next|previous|first|last) page of results$/`

### When I filter the rows of the page with "Kite"

Type into the "Search this table" box above the grid: the rows of the page that do not hold the text are hidden at once (nothing is sent to the server).

```gherkin
When I filter the rows of the page with "Kite"
When we filter the rows of the page with "Oslo"
And I filter the rows of the page with "Toys"
When I filter the rows of the page with "B-00"
Then I filter the rows of the page with "example.com"
```

Pattern: `/^(I |we )*filter the rows of the page with "([^"]*)"$/`

### Then the page should show 2 rows

The rows of the page that are shown (not hidden by the quick filter).

```gherkin
Then the page should show 2 rows
Then the page should show 1 row
And the page should show 25 rows
Then the page should show 7 rows
And the page should show 0 rows
```

Pattern: `/^the page should show (\d+) rows?$/`

### When I search the table for "Toys" in "category"

Search the table open with its "Search" tab: a value for a column (a list for a column of set values), "Go", and the rows found show.

```gherkin
When I search the table for "Toys" in "category"
When we search the table for "Oslo" in "city"
And I search the table for "Iron Pan" in "name"
When I search the table for "Ines Varga" in "author"
Then I search the table for "K-018" in "sku"
```

Pattern: `/^(I |we )*search the table for "([^"]*)" in "([^"]*)"$/`

### When I run the SQL query "SELECT name, city FROM customers WHERE city = 'Oslo'"

Run a query in the SQL box of the page (the "SQL" tab is opened first when the page has no box). The query runs against the database or the table open. A query that changes or removes data is confirmed first by the browser's own dialog: write "Given I will accept the next dialog" before it.

```gherkin
When I run the SQL query "SELECT name, city FROM customers WHERE city = 'Oslo'"
When we run the SQL query "SELECT COUNT(*) AS total FROM products"
And I run the SQL query "SELEKT * FROM customers"
When I run the SQL query "SELECT * FROM stock_by_category"
Then I run the SQL query "UPDATE products SET stock = stock WHERE id = 1"
```

Pattern: `/^(I |we )*run the SQL query "(.*)"$/`

### When I run the SQL query:

Run a query of several lines in the SQL box of the page.

```gherkin
When I run the SQL query:
When we run the SQL query:
And I run the SQL query:
Then I run the SQL query:
Given I run the SQL query:
```

Pattern: `/^(I |we )*run the SQL query:$/`

### Then I should see the success message "1 row inserted."

The page shows a success message (a green box, or a notice that passes) that holds the text.

```gherkin
Then I should see the success message "1 row inserted."
Then I should see the success message "1 row affected."
And I should see the success message "Your SQL query has been executed successfully."
Then we should see the success message "Import has been successfully finished"
And I should see the success message "The row has been deleted."
```

Pattern: `/^(I |we )*should see the success message "([^"]*)"$/`

### Then I should see the error message "#1064 - You have an error in your SQL syntax"

The page shows an error message (a red box) that holds the text: the server's own answer, with its error number.

```gherkin
Then I should see the error message "#1064 - You have an error in your SQL syntax"
Then I should see the error message "INSERT command denied to user 'viewer'"
And I should see the error message "#1142"
Then we should see the error message "No Privileges"
And I should see the error message "DELETE command denied"
```

Pattern: `/^(I |we )*should see the error message "([^"]*)"$/`

### Then I should see no error message

The page shows no error message (no red box).

```gherkin
Then I should see no error message
Then we should see no error message
And I should see no error message
Then I should see no error message
And we should see no error message
```

Pattern: `/^(I |we )*should see no error message$/`

### When I insert a row into the "customers" table of the "webship_shop" database with:

Insert a row into a table with its "Insert" form: the columns and their values (columns left out keep their default; an id that counts up by itself is left out). The step opens the table first.

```gherkin
When I insert a row into the "customers" table of the "webship_shop" database with:
When we insert a row into the "products" table of the "webship_shop" database with:
And I insert a row into the "books" table of the "webship_library" database with:
Given I insert a row into the "customers" table of the "webship_shop" database with:
When I insert a row into the "orders" table of the "webship_shop" database with:
```

Pattern: `/^(I |we )*insert a row into the "([^"]*)" table of the "([^"]*)" database with:$/`

### When I edit the row with "Webship test customer" with:

Edit the row of the results that holds a text: "Edit" in that row, the new values of the columns given, and "Go".

```gherkin
When I edit the row with "Webship test customer" with:
When we edit the row with "Webship test product" with:
And I edit the row with "Webship test book" with:
Given I edit the row with "Webship test customer" with:
When I edit the row with "webship.test@example.com" with:
```

Pattern: `/^(I |we )*edit the row with "([^"]*)" with:$/`

### When I start to delete the row with "Webship test customer"

Start to delete the row of the results that holds a text: "Delete" in that row. The page asks to confirm (answer with "When I confirm" or "When I cancel").

```gherkin
When I start to delete the row with "Webship test customer"
When we start to delete the row with "Webship test product"
And I start to delete the row with "Webship test book"
When I start to delete the row with "Iron Pan"
Given I start to delete the row with "webship.test@example.com"
```

Pattern: `/^(I |we )*start to delete the row with "([^"]*)"$/`

### When I delete the row with "Webship test customer"

Delete the row of the results that holds a text: "Delete" in that row and "OK" in the confirmation. The row leaves the grid.

```gherkin
When I delete the row with "Webship test customer"
When we delete the row with "Webship test product"
And I delete the row with "Webship test book"
Then I delete the row with "Webship test customer"
Given I delete the row with "webship.test@example.com"
```

Pattern: `/^(I |we )*delete the row with "([^"]*)"$/`

### Then the confirmation should ask "Do you really want to execute"

The confirmation dialog is open and asks a question that holds the text.

```gherkin
Then the confirmation should ask "Do you really want to execute"
Then the confirmation should ask "DELETE FROM customers"
And the confirmation should ask "You are about to DESTROY a complete table!"
Then the confirmation should ask "DROP TABLE"
And the confirmation should ask "Do you really want to execute"
```

Pattern: `/^the confirmation should ask "([^"]*)"$/`

### When I confirm

Answer the open confirmation dialog: "OK" to go on, "Cancel" to leave everything as it is.

```gherkin
When I confirm
When I cancel
And we confirm
Then I cancel
And I confirm
```

Pattern: `/^(I |we )*(confirm|cancel)$/`

### When I browse the table again

The table open is the one the page shows (after a form sent, its rows show again): the breadcrumb names it and its rows are listed.

```gherkin
When I browse the table again
When we browse the table again
And I browse the table again
Then I browse the table again
Given I browse the table again
```

Pattern: `/^(I |we )*browse the table again$/`

### When I go to the server start page

Go to the start page of the server, with the "Server: ..." link of the breadcrumb (or the address of the site when the page has none).

```gherkin
When I go to the server start page
When we go to the server start page
And I go to the server start page
Given I go to the server start page
Then I go to the server start page
```

Pattern: `/^(I |we )*go to the server start page$/`

### When I open the "webship_shop" database

Open a database by its name in the navigation panel on the left; its structure page opens (the list of its tables).

```gherkin
When I open the "webship_shop" database
When we open the "webship_library" database
And I open the "webship_shop" database
Given I open the "webship_shop" database
When I open the "webship_library" database
```

Pattern: `/^(I |we )*open the "([^"]*)" database$/`

### When I open the "products" table of the "webship_shop" database

Open a table of a database by their names: the database from the navigation panel, the table from its structure page. The rows of the table show.

```gherkin
When I open the "products" table of the "webship_shop" database
When we open the "customers" table of the "webship_shop" database
And I open the "books" table of the "webship_library" database
Given I open the "orders" table of the "webship_shop" database
When I open the "stock_by_category" table of the "webship_shop" database
```

Pattern: `/^(I |we )*open the "([^"]*)" table of the "([^"]*)" database$/`

### When I open the "SQL" tab

Open a tab of the menu at the top of the page by its name ("SQL", "Insert", "Export", "User accounts", ...); a tab under "More" is found there.

```gherkin
When I open the "SQL" tab
When we open the "Structure" tab
And I open the "Insert" tab
When I open the "User accounts" tab
Given I open the "Export" tab
```

Pattern: `/^(I |we )*open the "([^"]*)" tab$/`

### Then I should see the "User accounts" tab

The menu at the top of the page has (or has not) a tab: the tabs follow the privileges of the account ("User accounts" only for an account that may manage them).

```gherkin
Then I should see the "User accounts" tab
Then I should not see the "User accounts" tab
And we should see the "SQL" tab
Then I should see the "Insert" tab
And I should not see the "Replication" tab
```

Pattern: `/^(I |we )*should( not)* see the "([^"]*)" tab$/`

### Then the "SQL" tab should be the current one

The tab of a name is the current one (the page it opens is shown).

```gherkin
Then the "SQL" tab should be the current one
Then the "Structure" tab should be the current one
And the "Browse" tab should be the current one
Then the "Insert" tab should be the current one
And the "User accounts" tab should be the current one
```

Pattern: `/^the "([^"]*)" tab should be the current one$/`

### Then the breadcrumb should name the database "webship_shop"

The breadcrumb at the top of the page names a database, a table, or the server.

```gherkin
Then the breadcrumb should name the database "webship_shop"
Then the breadcrumb should name the table "products"
And the breadcrumb should name the server "db"
Then the breadcrumb should name the table "books"
And the breadcrumb should name the database "webship_library"
```

Pattern: `/^the breadcrumb should name the (server|database|table) "([^"]*)"$/`

### Then the navigation panel should list the "webship_shop" database

The navigation panel on the left lists (or does not list) a database: it lists the databases the account may see.

```gherkin
Then the navigation panel should list the "webship_shop" database
Then the navigation panel should not list the "webship_library" database
And the navigation panel should list the "webship_library" database
Then the navigation panel should not list the "webship_archive" database
And the navigation panel should list the "information_schema" database
```

Pattern: `/^the navigation panel should( not)* list the "([^"]*)" database$/`

### Then the databases page should list "webship_shop"

The "Databases" page of the server lists (or does not list) a database. Opens the page.

```gherkin
Then the databases page should list "webship_shop"
Then the databases page should not list "webship_library"
And the databases page should list "webship_library"
Then the databases page should not list "webship_archive"
And the databases page should list "information_schema"
```

Pattern: `/^the databases page should( not)* list "([^"]*)"$/`

### Then the database should have the tables "customers, orders, products"

The structure page of a database lists its tables and views (the given ones at least).

```gherkin
Then the database should have the tables "customers, orders, products"
Then the database should have the tables "books"
And the database should have the tables "stock_by_category"
Then the database should not have the table "webship_test_import"
And the database should have the table "customers"
```

Pattern: `/^the database should( not)* have the tables? "([^"]*)"$/`

### Then the table "products" should hold 30 rows

The structure page of a database gives a table a number of rows (its "Rows" column).

```gherkin
Then the table "products" should hold 30 rows
Then the table "customers" should hold 12 rows
And the table "orders" should hold 8 rows
Then the table "books" should hold 5 rows
And the table "customers" should hold 12 rows
```

Pattern: `/^the table "([^"]*)" should hold (\d+) rows?$/`

### Then the table should have the columns "id, customer_id, product_id, quantity, ordered_at"

The structure of the table open: its columns, by name, in their order.

```gherkin
Then the table should have the columns "id, customer_id, product_id, quantity, ordered_at"
Then the table should have the columns "id, name, email, city, created_at"
And the table should have the columns "id, sku, name, category, price, stock"
Then the table should have the columns "id, title, author, published"
And the table should have the columns "id, label"
```

Pattern: `/^the table should have the columns "([^"]*)"$/`

### Then the "price" column should be of the type "decimal(8,2)"

A column of the table open has a type, as the "Structure" tab shows it ("int(10)", "varchar(100)", "decimal(8,2)", "date", "enum(...)").

```gherkin
Then the "price" column should be of the type "decimal(8,2)"
Then the "name" column should be of the type "varchar(100)"
And the "created_at" column should be of the type "date"
Then the "quantity" column should be of the type "int"
And the "id" column should be of the type "int(10)"
```

Pattern: `/^the "([^"]*)" column should be of the type "([^"]*)"$/`

### Then the table should have the index "PRIMARY"

The table open has an index of a name (its "Indexes" list).

```gherkin
Then the table should have the index "PRIMARY"
Then the table should have the index "customer_id"
And the table should have the index "email"
Then the table should have the index "sku"
And the table should not have the index "city"
```

Pattern: `/^the table should( not)* have the index "([^"]*)"$/`

### Given I am a logged in user with the "editor" user

Log in to the database server as an account of the users registry (`worldParameters.users` in cucumber.js), by its handle, through the login form. The browser ends on the start page of the server.

```gherkin
Given I am a logged in user with the "editor" user
Given we are a logged in user with the "viewer" user
Given I am a logged in user with "administrator"
And I am a logged in user with the "editor" user
Given I am a logged in user with the "administrator" user
```

Pattern: `/^(I am |we are )*a logged in user with( the)* "([^"]*)"( user)*$/`

### When I log in as "viewer" with the login form

Log in through the login form as an account of the users registry, as a person does: the start page, the user name, the password, "Log in". The step fails when the server refuses the login.

```gherkin
When I log in as "viewer" with the login form
When we log in as "editor" with the login form
And I log in as "administrator" with the login form
When I log in as "editor" with the login form
Given I log in as "viewer" with the login form
```

Pattern: `/^(I |we )*log in as "([^"]*)" with the login form$/`

### When I log in with the username "editor" and the password "Not-the-password-1"

Send the login form with a user name and a password as given, for the refusals: the step itself never fails on a refusal (assert it with "the login should be refused with").

```gherkin
When I log in with the username "editor" and the password "Not-the-password-1"
When we log in with the username "nobody" and the password "Not-the-password-1"
And I log in with the username "viewer" and the password "wrong"
When I log in with the username "administrator" and the password "Wrong-1"
Given I log in with the username "editor" and the password "x"
```

Pattern: `/^(I |we )*log in with the username "([^"]*)" and the password "([^"]*)"$/`

### Then the login should be refused with "Cannot log in to the database server"

The login form refused the login, with a message that holds the given text (the server's own answer, such as "Access denied for user").

```gherkin
Then the login should be refused with "Cannot log in to the database server"
Then the login should be refused with "Access denied for user 'editor'"
And the login should be refused with "Access denied"
Then the login should be refused with "(using password: YES)"
And the login should be refused with "Access denied for user 'nobody'"
```

Pattern: `/^the login should be refused with "([^"]*)"$/`

### Then I should be logged in

An account is logged in (the page is not the login form). Opens the start page of the server.

```gherkin
Then I should be logged in
Then we should be logged in
And I should be logged in
Then I should not be logged in
And we should not be logged in
```

Pattern: `/^(I |we )*should( not)* be logged in$/`

### Then I should be logged in as "editor"

The account the start page names ("User: editor@..." in the Database server box) is the one of the users registry, by its handle.

```gherkin
Then I should be logged in as "editor"
Then we should be logged in as "viewer"
And I should be logged in as "administrator"
Then I should be logged in as "viewer"
And we should be logged in as "editor"
```

Pattern: `/^(I |we )*should be logged in as "([^"]*)"$/`

### When I log out

Log out with the "Log out" link at the top of the navigation panel; the login form comes back.

```gherkin
When I log out
When we log out
And I log out
Then I log out
Given I log out
```

Pattern: `/^(I |we )*log out$/`

### Then I should see the login form

The page shows (or does not show) the login form: the user name, the password and "Log in".

```gherkin
Then I should see the login form
Then we should see the login form
And I should see the login form
Then I should not see the login form
And we should not see the login form
```

Pattern: `/^(I |we )*should( not)* see the login form$/`

### When I choose the language "Deutsch - German"

Choose the language of the login page by the name its "Language" list shows; the page loads again in that language.

```gherkin
When I choose the language "Deutsch - German"
When we choose the language "Français - French"
And I choose the language "English"
When I choose the language "Español - Spanish"
Then I choose the language "English"
```

Pattern: `/^(I |we )*choose the language "([^"]*)"$/`

### Then the login form should be headed "Anmeldung"

The heading of the login form reads a text (in the language chosen).

```gherkin
Then the login form should be headed "Anmeldung"
Then the login form should be headed "Log in"
And the login form should be headed "Connexion"
Then the login form should be headed "Iniciar sesión"
And the login form should be headed "Log in"
```

Pattern: `/^the login form should be headed "([^"]*)"$/`

### When I export the "customers" table of the "webship_shop" database as "CSV"

Export a table, quickly (the "Quick" method), in a format of the "Format" list: the file the browser downloads is kept for the next steps.

```gherkin
When I export the "customers" table of the "webship_shop" database as "CSV"
When we export the "products" table of the "webship_shop" database as "SQL"
And I export the "books" table of the "webship_library" database as "JSON"
When I export the "orders" table of the "webship_shop" database as "XML"
Then I export the "customers" table of the "webship_shop" database as "YAML"
```

Pattern: `/^(I |we )*export the "([^"]*)" table of the "([^"]*)" database as "([^"]*)"$/`

### When I export the "webship_shop" database as "SQL"

Export a whole database, quickly, in a format of the "Format" list.

```gherkin
When I export the "webship_shop" database as "SQL"
When we export the "webship_library" database as "SQL"
And I export the "webship_shop" database as "JSON"
When I export the "webship_library" database as "CSV"
Then I export the "webship_shop" database as "XML"
```

Pattern: `/^(I |we )*export the "([^"]*)" database as "([^"]*)"$/`

### Then the exported file should be named "customers.csv"

The name of the file the last export downloaded.

```gherkin
Then the exported file should be named "customers.csv"
Then the exported file should be named "webship_shop.sql"
And the exported file should be named "books.json"
Then the exported file should be named "orders.xml"
And the exported file should be named "webship_library.sql"
```

Pattern: `/^the exported file should be named "([^"]*)"$/`

### Then the exported file should contain "Amal Haddad"

The file the last export downloaded holds (or does not hold) a text.

```gherkin
Then the exported file should contain "Amal Haddad"
Then the exported file should contain "CREATE TABLE `products`"
And the exported file should not contain "Webship test"
Then the exported file should contain "\"name\",\"email\""
And the exported file should contain "The Lantern Road"
```

Pattern: `/^the exported file should( not)* contain "(.*)"$/`

### When I import the file "tests/fixtures/import.sql" into the "webship_shop" database

Import a file into a database with its "Import" tab: the file chosen, the format guessed from its name, "Import". A path is read from the project folder (where cucumber-js runs) or from the pack's own fixtures.

```gherkin
When I import the file "tests/fixtures/import.sql" into the "webship_shop" database
When we import the file "tests/fixtures/import.sql" into the "webship_library" database
And I import the file "tests/fixtures/import.sql" into the "webship_shop" database
When I import the file "fixtures/import.sql" into the "webship_shop" database
Given I import the file "tests/fixtures/import.sql" into the "webship_shop" database
```

Pattern: `/^(I |we )*import the file "([^"]*)" into the "([^"]*)" database$/`

### When I drop the "webship_test_import" table

Drop a table of the database open: "Drop" in its row of the structure page and "OK" in the confirmation. The table leaves the list.

```gherkin
When I drop the "webship_test_import" table
When we drop the "webship_test_import" table
And I drop the "webship_test_notes" table
Then I drop the "webship_test_import" table
Given I drop the "webship_test_copy" table
```

Pattern: `/^(I |we )*drop the "([^"]*)" table$/`

### Then the user accounts should list "editor"

The "User accounts overview" of the server lists (or does not list) a database account by its name. Opens the page from the start page.

```gherkin
Then the user accounts should list "editor"
Then the user accounts should list "viewer"
And the user accounts should not list "webship_test_nobody"
Then the user accounts should list "administrator"
And the user accounts should not list "guest"
```

Pattern: `/^the user accounts should( not)* list "([^"]*)"$/`

### Then the account "viewer" should have the global privileges "USAGE"

The global privileges of an account, as the overview shows them ("USAGE" for none, "ALL PRIVILEGES", or a list).

```gherkin
Then the account "viewer" should have the global privileges "USAGE"
Then the account "administrator" should have the global privileges "ALL PRIVILEGES"
And the account "editor" should have the global privileges "USAGE"
Then the account "viewer" should have the global privileges "USAGE"
And the account "administrator" should have the global privileges "ALL PRIVILEGES"
```

Pattern: `/^the account "([^"]*)" should have the global privileges "([^"]*)"$/`

### Then the account "viewer" should have the privileges "SELECT, SHOW VIEW" on the "webship_shop" database

The privileges of an account on one database: "Edit privileges" in its row, the "Database" part, the row of the database.

```gherkin
Then the account "viewer" should have the privileges "SELECT, SHOW VIEW" on the "webship_shop" database
Then the account "editor" should have the privileges "ALL PRIVILEGES" on the "webship_shop" database
And the account "viewer" should have the privileges "SELECT, SHOW VIEW" on the "webship_shop" database
Then the account "editor" should have the privileges "ALL PRIVILEGES" on the "webship_shop" database
And the account "viewer" should have no privileges on the "webship_library" database
```

Pattern: `/^the account "([^"]*)" should have (?:the privileges "([^"]*)"|no privileges) on the "([^"]*)" database$/`

### When I try to change my password to "New-pass-1" retyped as "New-pass-2"

Open the "Change password" dialog of the start page, type a password and a different one into "Re-type", and press "Go": the page refuses with a message box and changes nothing. The dialog is closed after.

```gherkin
When I try to change my password to "New-pass-1" retyped as "New-pass-2"
When we try to change my password to "abc12345" retyped as "abc99999"
And I try to change my password to "" retyped as ""
When I try to change my password to "Same-1" retyped as "Other-1"
Given I try to change my password to "x" retyped as "y"
```

Pattern: `/^(I |we )*try to change my password to "([^"]*)" retyped as "([^"]*)"$/`

### Then the password change should be refused with "The passwords aren't the same!"

The password change was refused with a message that holds the text, and nothing was changed.

```gherkin
Then the password change should be refused with "The passwords aren't the same!"
Then the password change should be refused with "The password is empty!"
And the password change should be refused with "aren't the same"
Then the password change should be refused with "The passwords aren't the same!"
And the password change should be refused with "empty"
```

Pattern: `/^the password change should be refused with "([^"]*)"$/`
