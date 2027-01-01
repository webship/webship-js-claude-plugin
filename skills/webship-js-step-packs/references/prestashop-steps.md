# @webship-js/prestashop-steps

> Source: @webship-js/prestashop-steps 2.0.7 (npm, MIT), https://github.com/webship/prestashop-steps. Generated 2027-01-01 by scripts/refresh-knowledge.sh.

## Contents

- Given I am logged in to the back office as "admin"
- When I log in to the back office with "admin@example.com" and "wrong-password"
- When I log out of the back office
- Then I should be logged in to the back office
- Then the back office should greet "Shop"
- When I open "Catalog > Products" in the back office menu
- Then I should see "Modules" in the back office menu
- Then the current back office menu item should be "Products"
- Then the back office page title should be "Products"
- Then the back office breadcrumb should be "Catalog > Products"
- When I press the back office toolbar button "Add new category"
- When I open the back office path "improve/modules/manage"
- When I open the back office path "sell/catalog/products/" without the security token
- Then I should see the invalid security token page
- Then I should see the access denied page
- Then I should see the success message "Successful update"
- Then I should not see any error message
- Then I should see the notification "The status has been successfully updated."
- Then I should see the field error "The field name is required at least in your default language."
- Then I should see the confirmation dialog "Duplicate product"
- When I confirm the dialog
- When I cancel the dialog
- Then I should not see a confirmation dialog
- When I filter the list by "Name" with "mug"
- When I reset the list filters
- Then the list should have 5 rows
- Then I should see "Customizable mug" in the list
- Then the first row of the list should contain "Customizable mug"
- Then the "Quantity" of the list row "Customizable mug" should be "300"
- When I open the list row "Customizable mug"
- When I choose "Duplicate" for the list row "Customizable mug"
- When I select the list row "Webship bulk mug"
- When I choose the bulk action "Delete selection"
- When I wait for the bulk action to finish
- When I flip the "Status" switch of the list row "Webship bulk mug"
- Then the "Status" switch of the list row "Webship bulk mug" should be on
- When I sort the list by "Name" in ascending order
- When I show 10 rows per page in the list
- When I go to the next page of the list
- Then the list pagination should read "Viewing 1-10 out of 19 (page 1 / 2)"
- When I fill in the back office field "Name" with "Webship test category"
- Then the back office field "Name" should contain "Webship test category"
- When I choose "Percent (%)" for the back office field "Apply a discount"
- When I open the back office form tab "Actions"
- When I save the back office form
- When I create a "standard" product
- When I set the product name to "Webship test mug"
- Then the product name should be "Webship test mug"
- When I set the product price to "21.50"
- Then the product price should be "21.50"
- When I add 5 items to the product stock
- Then the product stock should be 305
- When I set the product reference to "webship_1"
- When I add the product to the category "Men"
- Then the product should be in the category "Men"
- When I upload the product image "product.png"
- Then the product should have 1 image
- When I put the product online
- Then the product should be online
- When I save the product
- When I delete the product from its page
- When I go back to the catalog
- Given no "Webship test mug" is left in "Catalog > Products"
- When I open the placed order in the back office
- Then I should see the placed order in the list
- Then the order page should be titled "KHWLILZLL from John DOE"
- When I change the order status to "Payment accepted"
- Then the order status should be "Payment accepted"
- Then the latest order history entry should be "Payment accepted"
- Then the order history should have 2 entries
- When I set the order note to "Call the customer before shipping"
- Then the order note should be "Call the customer before shipping"
- Then the order should contain the product "Mug The best is yet to come"
- When I search the modules for "Banner"
- Then I should see the module "Banner"
- When I disable the module "Banner"
- Then the module "Banner" should be enabled
- Given I am signed in to the shop as "customer"
- When I sign in to the shop with "customer@example.com" and "wrong-password"
- When I sign out of the shop
- Then I should be signed in to the shop
- Given I am on the shop "cart" page
- Then I should be on a "category" shop page
- When I open "Clothes" in the shop menu
- Then the shop breadcrumb should be "Home > Accessories"
- Then the product list should show 11 products
- Then the product list should announce "There are 11 products."
- Then I should see the product "Customizable mug" in the product list
- Then the first product of the product list should be "Brown bear cushion"
- When I sort the product list by "Name, A to Z"
- Then the product list should be sorted by "Name, A to Z"
- When I filter the product list by "Categories" with "Stationery"
- Then the active filters should include "Categories: Stationery"
- When I remove the active filter "Categories: Stationery"
- When I go to the next page of the product list
- Then the product list should be on page 2
- When I search the shop for "mug"
- When I type "mug" in the shop search
- Then the search suggestions should include "Customizable mug"
- When I open the product "Hummingbird printed t-shirt"
- When I choose "M" for the product option "Size"
- Then the product option "Size" should be "M"
- When I set the quantity to buy to 2
- Then the price of the product should be "$19.12"
- When I add the product to the cart
- Then the cart dialog should show "Hummingbird printed t-shirt"
- When I continue shopping from the cart dialog
- Given my cart is empty
- Then the cart should contain "Hummingbird printed t-shirt"
- Then the cart should hold 2 items
- When I change the cart quantity of "Hummingbird printed t-shirt" to 3
- Then the cart quantity of "Hummingbird printed t-shirt" should be 3
- When I remove "Hummingbird printed t-shirt" from the cart
- Then the cart should be empty
- When I apply the voucher "WEBSHIP10"
- Then the cart should have the voucher "Webship ten percent"
- When I remove the voucher "Webship ten percent"
- Then the cart summary should show "Total (tax incl.)" as "$45.24"
- When I proceed to checkout
- Then the checkout step should be "Personal Information"
- When I fill in the checkout field "First name" with "Greta"
- When I select "Florida" for the checkout field "State"
- When I tick the checkout box "Customer data privacy"
- When I choose the delivery address "Home"
- When I choose the delivery option "My carrier"
- When I continue the checkout
- When I choose the payment method "Pay by bank wire"
- When I accept the terms of service
- Then the place order button should be disabled
- When I place the order
- Then the order should be confirmed
- Then the order confirmation should show "Payment method: Bank transfer"
- Then my order history should list the placed order
- When I open the placed order in my order history
- Then I should see the address "Home"
- Given I have no address "Office"
- When I delete the address "Office"
- When I fill in the shop field "Alias" with "Office"
- When I select "Florida" for the shop field "State"
- When I tick the shop box "Customer data privacy"
- When I send the shop form

Cucumber step definitions for testing PrestaShop shops with webship-js: the back office (session, menu, lists, products, categories, orders, customers, discounts, modules, permissions) and the shop (catalog, search, product page, cart, checkout, customer account, contact).

- Install: `npm install --save-dev @webship-js/prestashop-steps`
- npm: https://www.npmjs.com/package/@webship-js/prestashop-steps
- Source: https://github.com/webship/prestashop-steps
- Docs: https://webship.co/docs/webship-js/2.0.x/prestashop-step-definitions
- Load it: add `'node_modules/@webship-js/prestashop-steps/tests/step-definitions/*.steps.js'` to `require` in cucumber.js, after the webship-js steps (the pack's README has the details).

## Steps (141)

### Given I am logged in to the back office as "admin"

Log in to the back office as an employee of the registry (`worldParameters.employees` in cucumber.js), by its handle.

```gherkin
Given I am logged in to the back office as "admin"
Given we are logged in to the back office as "admin"
Given I am logged in to the back office as "salesman"
Given logged in to the back office as "admin"
And I am logged in to the back office as "salesman"
```

Pattern: `/^(I am |we are )?logged in to the back office as "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/prestashop-step-definitions/given-i-am-logged-in-to-the-back-office-as

### When I log in to the back office with "admin@example.com" and "wrong-password"

Send the sign-in form of the back office with an e-mail address and a password, without expecting it to succeed: for the refused sign-in.

```gherkin
When I log in to the back office with "admin@example.com" and "wrong-password"
When we log in to the back office with "admin@example.com" and "wrong-password"
When I log in to the back office with "nobody@example.com" and "Whatever123456789!"
And I log in to the back office with "salesman@example.com" and "x"
When log in to the back office with "admin@example.com" and "nope"
```

Pattern: `/^(I |we )*log in to the back office with "([^"]*)" and "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/prestashop-step-definitions/when-i-log-in-to-the-back-office-with-and

### When I log out of the back office

Log out of the back office through the employee menu of the header, the way a person does: open the menu, press "Sign out".

```gherkin
When I log out of the back office
When we log out of the back office
And I log out of the back office
Then I log out of the back office
When log out of the back office
```

Pattern: `/^(I |we )*log out of the back office$/`

Docs: https://webship.co/docs/webship-js/2.0.x/prestashop-step-definitions/when-i-log-out-of-the-back-office

### Then I should be logged in to the back office

Assert that an employee session is open (the header shows the employee menu with "Sign out") or that it is not (the sign-in form is shown instead).

```gherkin
Then I should be logged in to the back office
Then I should not be logged in to the back office
Then we should be logged in to the back office
And I should not be logged in to the back office
Then should be logged in to the back office
```

Pattern: `/^(I |we )*should( not)* be logged in to the back office$/`

Docs: https://webship.co/docs/webship-js/2.0.x/prestashop-step-definitions/then-i-should-be-logged-in-to-the-back-office

### Then the back office should greet "Shop"

Assert the first name the employee menu greets ("Welcome back Shop").

```gherkin
Then the back office should greet "Shop"
Then the back office should greet "Sam"
And the back office should greet "Shop"
Then the back office should greet "Welcome back Shop"
Then the back office should greet "Welcome back Sam"
```

Pattern: `/^the back office should greet "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/prestashop-step-definitions/then-the-back-office-should-greet

### When I open "Catalog > Products" in the back office menu

Open a page from the main menu of the back office, by the labels a person reads: an entry ("Stats") or an entry and its item ("Catalog > Products"). The link of the menu carries the security token of the session.

```gherkin
When I open "Catalog > Products" in the back office menu
When I open "Orders > Orders" in the back office menu
When we open "Customers > Customers" in the back office menu
And I open "Modules > Module Manager" in the back office menu
When I open "Catalog > Discounts" in the back office menu
```

Pattern: `/^(I |we )*open "([^"]*)" in the back office menu$/`

Docs: https://webship.co/docs/webship-js/2.0.x/prestashop-step-definitions/when-i-open-in-the-back-office-menu

### Then I should see "Modules" in the back office menu

Assert that the main menu shows, or does not show, an entry or an item to the employee: a limited profile sees fewer of them.

```gherkin
Then I should see "Modules" in the back office menu
Then I should not see "Modules" in the back office menu
Then I should see "Catalog > Products" in the back office menu
Then we should not see "Customers > Customers" in the back office menu
And I should not see "Advanced Parameters > Team" in the back office menu
```

Pattern: `/^(I |we )*should( not)* see "([^"]*)" in the back office menu$/`

Docs: https://webship.co/docs/webship-js/2.0.x/prestashop-step-definitions/then-i-should-see-in-the-back-office-menu

### Then the current back office menu item should be "Products"

Assert which item of the main menu is the current one, by its label.

```gherkin
Then the current back office menu item should be "Products"
Then the current back office menu item should be "Orders"
Then the current back office menu item should be "Module Manager"
And the current back office menu item should be "Dashboard"
Then the current back office menu item should be "Categories"
```

Pattern: `/^the current back office menu item should be "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/prestashop-step-definitions/then-the-current-back-office-menu-item-should-be

### Then the back office page title should be "Products"

Assert the title of the back-office page (its h1). The product page has none; assert its fields instead.

```gherkin
Then the back office page title should be "Products"
Then the back office page title should be "Orders"
Then the back office page title should be "Module manager"
And the back office page title should be "New category"
Then the back office page title should be "Cart Rules"
```

Pattern: `/^the back office page title should be "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/prestashop-step-definitions/then-the-back-office-page-title-should-be

### Then the back office breadcrumb should be "Catalog > Products"

Assert the breadcrumb of the back-office page, written with " > " between its parts.

```gherkin
Then the back office breadcrumb should be "Catalog > Products"
Then the back office breadcrumb should be "Orders > Shopping Carts"
Then the back office breadcrumb should be "Customers > Addresses"
And the back office breadcrumb should be "Module Manager > Modules"
Then the back office breadcrumb should be "Discounts > Cart Rules"
```

Pattern: `/^the back office breadcrumb should be "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/prestashop-step-definitions/then-the-back-office-breadcrumb-should-be

### When I press the back office toolbar button "Add new category"

Press a button of the toolbar at the top right of a back-office page, by its label: "Add new category", "Add new customer", "Add new cart rule", "Edit category"… They are links with an icon, which the generic press step (buttons only) does not find. ("Add new product" opens a dialog: use the step that creates a product.)

```gherkin
When I press the back office toolbar button "Add new category"
When I press the back office toolbar button "Add new cart rule"
When we press the back office toolbar button "Add new customer"
And I press the back office toolbar button "Add new address"
When I press the back office toolbar button "Edit category"
```

Pattern: `/^(I |we )*press the back office toolbar button "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/prestashop-step-definitions/when-i-press-the-back-office-toolbar-button

### When I open the back office path "improve/modules/manage"

Open a back-office address by its path after the back-office folder, with the security token of the session (read from the menu links). Use it for a page the menu does not show, such as one the employee may not open.

```gherkin
When I open the back office path "improve/modules/manage"
When I open the back office path "configure/advanced/employees/"
When we open the back office path "sell/catalog/products/"
And I open the back office path "index.php?controller=AdminDashboard"
When I open the back office path "sell/orders/"
```

Pattern: `/^(I |we )*open the back office path "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/prestashop-step-definitions/when-i-open-the-back-office-path

### When I open the back office path "sell/catalog/products/" without the security token

Open a back-office address without the security token, as a pasted or bookmarked link would: the back office answers with its "Invalid token" page.

```gherkin
When I open the back office path "sell/catalog/products/" without the security token
When I open the back office path "sell/orders/" without the security token
When we open the back office path "improve/modules/manage" without the security token
And I open the back office path "sell/customers/" without the security token
When I open the back office path "configure/advanced/employees/" without the security token
```

Pattern: `/^(I |we )*open the back office path "([^"]*)" without the security token$/`

Docs: https://webship.co/docs/webship-js/2.0.x/prestashop-step-definitions/when-i-open-the-back-office-path-without-the-security-token

### Then I should see the invalid security token page

Assert that the back office shows its "Invalid token" page, which asks whether to display a page opened without the security token.

```gherkin
Then I should see the invalid security token page
Then we should see the invalid security token page
And I should see the invalid security token page
Then I should not see the invalid security token page
Then should see the invalid security token page
```

Pattern: `/^(I |we )*should( not)* see the invalid security token page$/`

Docs: https://webship.co/docs/webship-js/2.0.x/prestashop-step-definitions/then-i-should-see-the-invalid-security-token-page

### Then I should see the access denied page

Assert that the back office refused the page to the employee: the access denied page ("You do not have permission to do this", HTTP 403), or not.

```gherkin
Then I should see the access denied page
Then I should not see the access denied page
Then we should see the access denied page
And I should see the access denied page
Then should not see the access denied page
```

Pattern: `/^(I |we )*should( not)* see the access denied page$/`

Docs: https://webship.co/docs/webship-js/2.0.x/prestashop-step-definitions/then-i-should-see-the-access-denied-page

### Then I should see the success message "Successful update"

Assert a message of the page by its type and text: the green, red, yellow or blue box the back office and the shop show after an action. The text may be a part of the message.

```gherkin
Then I should see the success message "Successful update"
Then I should see the error message "The employee does not exist, or the password provided is incorrect."
Then I should not see the error message "Authentication failed."
Then we should see the success message "Successful creation"
And I should see the info message "You have not placed any orders."
```

Pattern: `/^(I |we )*should( not)* see the (success|error|warning|info) message "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/prestashop-step-definitions/then-i-should-see-the-success-message

### Then I should not see any error message

Assert that the page shows no message of a type at all, for example no error after saving.

```gherkin
Then I should not see any error message
Then I should not see any warning message
Then we should not see any error message
And I should not see any error message
Then should not see any success message
```

Pattern: `/^(I |we )*should not see any (success|error|warning) message$/`

Docs: https://webship.co/docs/webship-js/2.0.x/prestashop-step-definitions/then-i-should-not-see-any-error-message

### Then I should see the notification "The status has been successfully updated."

Assert the notification that slides in at the top right of the back office after an action that does not reload the page (a row switch, a module).

```gherkin
Then I should see the notification "The status has been successfully updated."
Then I should see the notification "Enable action on module ps_banner succeeded."
Then we should see the notification "Disable action on module ps_banner succeeded."
And I should see the notification "successfully updated"
Then I should not see the notification "Error"
```

Pattern: `/^(I |we )*should( not)* see the notification "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/prestashop-step-definitions/then-i-should-see-the-notification

### Then I should see the field error "The field name is required at least in your default language."

Assert the error a form shows under one of its fields, in the back office (a red line under the field) or in the shop.

```gherkin
Then I should see the field error "The field name is required at least in your default language."
Then I should see the field error "This value should be either positive or zero."
Then we should see the field error "This voucher does not exist."
And I should not see the field error "The field name is required"
Then I should see the field error "is required"
```

Pattern: `/^(I |we )*should( not)* see the field error "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/prestashop-step-definitions/then-i-should-see-the-field-error

### Then I should see the confirmation dialog "Duplicate product"

Assert that a confirmation dialog is open and that its title or its text contains the given words.

```gherkin
Then I should see the confirmation dialog "Duplicate product"
Then I should see the confirmation dialog "Permanently delete this product?"
Then we should see the confirmation dialog "Delete selected item?"
And I should see the confirmation dialog "What do you want to do with the products associated with this category?"
Then I should see the confirmation dialog "How do you want to delete the selected customers?"
```

Pattern: `/^(I |we )*should see the confirmation dialog "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/prestashop-step-definitions/then-i-should-see-the-confirmation-dialog

### When I confirm the dialog

Confirm the open dialog: press its confirming button ("Delete", "Duplicate", "Yes"…), whatever its label.

```gherkin
When I confirm the dialog
When we confirm the dialog
And I confirm the dialog
Then I confirm the dialog
When confirm the dialog
```

Pattern: `/^(I |we )*confirm the dialog$/`

Docs: https://webship.co/docs/webship-js/2.0.x/prestashop-step-definitions/when-i-confirm-the-dialog

### When I cancel the dialog

Cancel the open dialog: press its "Cancel" (or "No") button, so nothing is changed.

```gherkin
When I cancel the dialog
When we cancel the dialog
And I cancel the dialog
Then I cancel the dialog
When cancel the dialog
```

Pattern: `/^(I |we )*cancel the dialog$/`

Docs: https://webship.co/docs/webship-js/2.0.x/prestashop-step-definitions/when-i-cancel-the-dialog

### Then I should not see a confirmation dialog

Assert that no confirmation dialog is open (any more).

```gherkin
Then I should not see a confirmation dialog
Then we should not see a confirmation dialog
And I should not see a confirmation dialog
Then should not see a confirmation dialog
But I should not see a confirmation dialog
```

Pattern: `/^(I |we )*should not see a confirmation dialog$/`

Docs: https://webship.co/docs/webship-js/2.0.x/prestashop-step-definitions/then-i-should-not-see-a-confirmation-dialog

### When I filter the list by "Name" with "mug"

Filter the list of the page by one of its columns: type the value in the filter under the column title (or choose it, when the filter is a select) and press "Search". The list remembers the filter for the employee until it is reset.

```gherkin
When I filter the list by "Name" with "mug"
When I filter the list by "Reference" with "demo_14"
When we filter the list by "Email address" with "customer@example.com"
And I filter the list by "Status" with "Awaiting check payment"
When I filter the list by "Category" with "Art"
```

Pattern: `/^(I |we )*filter the list by "([^"]*)" with "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/prestashop-step-definitions/when-i-filter-the-list-by-with

### When I reset the list filters

Reset the filters of the list ("Reset"), so it shows every record again. Does nothing when the list is not filtered.

```gherkin
When I reset the list filters
When we reset the list filters
And I reset the list filters
Given I reset the list filters
Then I reset the list filters
```

Pattern: `/^(I |we )*reset the list filters$/`

Docs: https://webship.co/docs/webship-js/2.0.x/prestashop-step-definitions/when-i-reset-the-list-filters

### Then the list should have 5 rows

Assert how many records the list shows on this page.

```gherkin
Then the list should have 5 rows
Then the list should have 1 row
Then the list should have 0 rows
And the list should have 19 rows
Then the list should have 10 rows
```

Pattern: `/^the list should have (\d+) rows?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/prestashop-step-definitions/then-the-list-should-have-5-rows

### Then I should see "Customizable mug" in the list

Assert that the list shows, or does not show, a row containing the text.

```gherkin
Then I should see "Customizable mug" in the list
Then I should not see "Webship test mug" in the list
Then we should see "customer@example.com" in the list
And I should not see "Webship test category" in the list
Then I should see "WEBSHIP10" in the list
```

Pattern: `/^(I |we )*should( not)* see "([^"]*)" in the list$/`

Docs: https://webship.co/docs/webship-js/2.0.x/prestashop-step-definitions/then-i-should-see-in-the-list

### Then the first row of the list should contain "Customizable mug"

Assert that the first row of the list contains the text: what is on top after a sort, or the newest order.

```gherkin
Then the first row of the list should contain "Customizable mug"
Then the first row of the list should contain "Awaiting check payment"
And the first row of the list should contain "C. Customer"
Then the first row of the list should contain "Bank transfer"
Then the first row of the list should contain "demo_14"
```

Pattern: `/^the first row of the list should contain "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/prestashop-step-definitions/then-the-first-row-of-the-list-should-contain

### Then the "Quantity" of the list row "Customizable mug" should be "300"

Assert the content of one cell: the value in a column for the row that shows the given text.

```gherkin
Then the "Quantity" of the list row "Customizable mug" should be "300"
Then the "Category" of the list row "Customizable mug" should be "Home Accessories"
Then the "Payment" of the list row "KHWLILZLL" should be "Bank wire"
And the "Code" of the list row "Webship ten percent" should be "WEBSHIP10"
Then the "Group" of the list row "customer@example.com" should be "Customer"
```

Pattern: `/^the "([^"]*)" of the list row "([^"]*)" should be "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/prestashop-step-definitions/then-the-of-the-list-row-should-be

### When I open the list row "Customizable mug"

Open a record from the list by the main action of its row: the icon that is always visible in the last column (Edit for products and customers, View for orders, carts and categories).

```gherkin
When I open the list row "Customizable mug"
When I open the list row "KHWLILZLL"
When we open the list row "customer@example.com"
And I open the list row "Webship test category"
When I open the list row "Webship ten percent"
```

Pattern: `/^(I |we )*open the list row "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/prestashop-step-definitions/when-i-open-the-list-row

### When I choose "Duplicate" for the list row "Customizable mug"

Choose an action of a list row by its name: the visible icon ("Edit", "View") or an entry of the menu behind the dots ("Preview", "Duplicate", "Delete"), which the step opens. Destructive actions then ask for a confirmation in a dialog.

```gherkin
When I choose "Duplicate" for the list row "Customizable mug"
When I choose "Delete" for the list row "Webship test mug"
When we choose "View" for the list row "customer@example.com"
And I choose "Edit" for the list row "Webship test category"
When I choose "Delete" for the list row "Webship ten percent"
```

Pattern: `/^(I |we )*choose "([^"]*)" for the list row "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/prestashop-step-definitions/when-i-choose-for-the-list-row

### When I select the list row "Webship bulk mug"

Tick the checkbox of a list row, to act on it with a bulk action.

```gherkin
When I select the list row "Webship bulk mug"
When we select the list row "Webship test category"
And I select the list row "Customizable mug"
When I select the list row "demo_14"
When select the list row "Webship bulk mug"
```

Pattern: `/^(I |we )*select the list row "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/prestashop-step-definitions/when-i-select-the-list-row

### When I choose the bulk action "Delete selection"

Choose a bulk action for the selected rows from the "Bulk actions" menu, which is disabled until a row is selected. The action then asks for a confirmation in a dialog.

```gherkin
When I choose the bulk action "Delete selection"
When I choose the bulk action "Deactivate selection"
When we choose the bulk action "Activate selection"
And I choose the bulk action "Duplicate selection"
When choose the bulk action "Delete selection"
```

Pattern: `/^(I |we )*choose the bulk action "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/prestashop-step-definitions/when-i-choose-the-bulk-action

### When I wait for the bulk action to finish

Wait for a bulk action of the products list to finish: its progress dialog reaches 100 % and stays open until "Close" is pressed, which reloads the list. Fails when the progress dialog reports an error.

```gherkin
When I wait for the bulk action to finish
When we wait for the bulk action to finish
And I wait for the bulk action to finish
Then I wait for the bulk action to finish
When wait for the bulk action to finish
```

Pattern: `/^(I |we )*wait for the bulk action to finish$/`

Docs: https://webship.co/docs/webship-js/2.0.x/prestashop-step-definitions/when-i-wait-for-the-bulk-action-to-finish

### When I flip the "Status" switch of the list row "Webship bulk mug"

Flip the switch a list row shows in a column (the "Status" of a product, the "Displayed" of a category, the "Enabled" of a customer). The list saves it in the background and confirms with a notification.

```gherkin
When I flip the "Status" switch of the list row "Webship bulk mug"
When I flip the "Displayed" switch of the list row "Webship test category"
When we flip the "Status" switch of the list row "Customizable mug"
And I flip the "Enabled" switch of the list row "shopper@example.com"
When flip the "Status" switch of the list row "Webship bulk mug"
```

Pattern: `/^(I |we )*flip the "([^"]*)" switch of the list row "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/prestashop-step-definitions/when-i-flip-the-switch-of-the-list-row

### Then the "Status" switch of the list row "Webship bulk mug" should be on

Assert whether the switch a list row shows in a column is on or off.

```gherkin
Then the "Status" switch of the list row "Webship bulk mug" should be on
Then the "Status" switch of the list row "Webship bulk mug" should be off
Then the "Displayed" switch of the list row "Webship test category" should be on
And the "Status" switch of the list row "Customizable mug" should be on
Then the "Enabled" switch of the list row "shopper@example.com" should be on
```

Pattern: `/^the "([^"]*)" switch of the list row "([^"]*)" should be (on|off)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/prestashop-step-definitions/then-the-switch-of-the-list-row-should-be-on

### When I sort the list by "Name" in ascending order

Sort the list by a column, in ascending or descending order, with the sort control of its title. The list remembers the order for the employee, as it remembers its filters: put the usual order back at the end of a scenario.

```gherkin
When I sort the list by "Name" in ascending order
When I sort the list by "ID" in descending order
When we sort the list by "Quantity" in descending order
And I sort the list by "Reference" in ascending order
When sort the list by "Name" in descending order
```

Pattern: `/^(I |we )*sort the list by "([^"]*)" in (ascending|descending) order$/`

Docs: https://webship.co/docs/webship-js/2.0.x/prestashop-step-definitions/when-i-sort-the-list-by-in-ascending-order

### When I show 10 rows per page in the list

Choose how many records the list shows per page ("Items per page").

```gherkin
When I show 10 rows per page in the list
When I show 20 rows per page in the list
When we show 50 rows per page in the list
And I show 10 rows per page in the list
When show 100 rows per page in the list
```

Pattern: `/^(I |we )*show (\d+) rows per page in the list$/`

Docs: https://webship.co/docs/webship-js/2.0.x/prestashop-step-definitions/when-i-show-10-rows-per-page-in-the-list

### When I go to the next page of the list

Go to the next or to the previous page of the list.

```gherkin
When I go to the next page of the list
When I go to the previous page of the list
When we go to the next page of the list
And I go to the previous page of the list
When go to the next page of the list
```

Pattern: `/^(I |we )*go to the (next|previous) page of the list$/`

Docs: https://webship.co/docs/webship-js/2.0.x/prestashop-step-definitions/when-i-go-to-the-next-page-of-the-list

### Then the list pagination should read "Viewing 1-10 out of 19 (page 1 / 2)"

Assert what the pagination of the list reads, for example "Viewing 1-10 out of 19 (page 1 / 2)". The text may be a part of it.

```gherkin
Then the list pagination should read "Viewing 1-10 out of 19 (page 1 / 2)"
Then the list pagination should read "Viewing 11-19 out of 19 (page 2 / 2)"
Then the list pagination should read "out of 19"
And the list pagination should read "page 2 / 2"
Then the list pagination should read "Viewing 1-19 out of 19 (page 1 / 1)"
```

Pattern: `/^the list pagination should read "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/prestashop-step-definitions/then-the-list-pagination-should-read

### When I fill in the back office field "Name" with "Webship test category"

Fill in a field of a back-office form, found by the label a person reads next to it. Many back-office fields have no usable accessible name (the name of a category announces itself as "category_name_1 input"), so the generic fill step cannot find them by label.

```gherkin
When I fill in the back office field "Name" with "Webship test category"
When I fill in the back office field "Code" with "WEBSHIP10"
When we fill in the back office field "Value" with "10"
And I fill in the back office field "Friendly URL" with "webship-test-category"
When I fill in the back office field "Name" with ""
```

Pattern: `/^(I |we )*fill in the back office field "([^"]*)" with "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/prestashop-step-definitions/when-i-fill-in-the-back-office-field-with

### Then the back office field "Name" should contain "Webship test category"

Assert the value of a field of a back-office form, found by its label.

```gherkin
Then the back office field "Name" should contain "Webship test category"
Then the back office field "Friendly URL" should contain "webship-test-category"
Then the back office field "Code" should contain "WEBSHIP10"
And the back office field "Value" should contain "10"
Then the back office field "Name" should contain ""
```

Pattern: `/^the back office field "([^"]*)" should contain "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/prestashop-step-definitions/then-the-back-office-field-should-contain

### When I choose "Percent (%)" for the back office field "Apply a discount"

Choose an option of a back-office field made of radio buttons or of a select, found by the label of the field and the label of the option.

```gherkin
When I choose "Percent (%)" for the back office field "Apply a discount"
When I choose "No" for the back office field "Enabled"
When we choose "Yes" for the back office field "Free shipping"
And I choose "Yes" for the back office field "Enabled"
When I choose "Amount" for the back office field "Apply a discount"
```

Pattern: `/^(I |we )*choose "([^"]*)" for the back office field "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/prestashop-step-definitions/when-i-choose-for-the-back-office-field

### When I open the back office form tab "Actions"

Open a tab of a back-office form by its title (the tabs of the product page, or "Information", "Conditions", "Actions" of a cart rule).

```gherkin
When I open the back office form tab "Actions"
When I open the back office form tab "Pricing"
When we open the back office form tab "Stocks"
And I open the back office form tab "Conditions"
When I open the back office form tab "Details"
```

Pattern: `/^(I |we )*open the back office form tab "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/prestashop-step-definitions/when-i-open-the-back-office-form-tab

### When I save the back office form

Save the back-office form of the page with its "Save" button and wait for the answer of the back office: a message, a field error, or the list the form returns to.

```gherkin
When I save the back office form
When we save the back office form
And I save the back office form
Then I save the back office form
When save the back office form
```

Pattern: `/^(I |we )*save the back office form$/`

Docs: https://webship.co/docs/webship-js/2.0.x/prestashop-step-definitions/when-i-save-the-back-office-form

### When I create a "standard" product

Create a product of a type from the products list: press "Add new product", choose the type in the dialog (it is a page inside a frame) and confirm. The back office creates the product at once, nameless and offline, and opens its page: give it a name and save it, or delete it.

```gherkin
When I create a "standard" product
When I create a "virtual" product
When we create a "standard" product
And I create a "combinations" product
When I create a "pack" product
```

Pattern: `/^(I |we )*create a "(standard|combinations|pack|virtual)" product$/`

Docs: https://webship.co/docs/webship-js/2.0.x/prestashop-step-definitions/when-i-create-a-product

### When I set the product name to "Webship test mug"

Set the name of the product on the product page.

```gherkin
When I set the product name to "Webship test mug"
When we set the product name to "Webship bulk mug"
And I set the product name to "Webship test mug, second edition"
When I set the product name to "Webship offline product"
When set the product name to "Webship test mug"
```

Pattern: `/^(I |we )*set the product name to "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/prestashop-step-definitions/when-i-set-the-product-name-to

### Then the product name should be "Webship test mug"

Assert the name the product page shows.

```gherkin
Then the product name should be "Webship test mug"
Then the product name should be "copy of Customizable mug"
And the product name should be "Customizable mug"
Then the product name should be "Webship bulk mug"
Then the product name should be ""
```

Pattern: `/^the product name should be "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/prestashop-step-definitions/then-the-product-name-should-be

### When I set the product price to "21.50"

Set the retail price of the product, tax excluded (Pricing tab).

```gherkin
When I set the product price to "21.50"
When I set the product price to "9.5"
When we set the product price to "100"
And I set the product price to "-5"
When set the product price to "0"
```

Pattern: `/^(I |we )*set the product price to "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/prestashop-step-definitions/when-i-set-the-product-price-to

### Then the product price should be "21.50"

Assert the retail price of the product, tax excluded, as a number: "21.5" matches the "21.500000" the field shows.

```gherkin
Then the product price should be "21.50"
Then the product price should be "13.9"
And the product price should be "9.5"
Then the product price should be "0"
Then the product price should be "100"
```

Pattern: `/^the product price should be "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/prestashop-step-definitions/then-the-product-price-should-be

### When I add 5 items to the product stock

Add items to, or remove items from, the stock of the product (Stocks tab). The product page has no quantity field: the quantity is changed by a difference ("Add or subtract items") and each change is logged as a stock movement when the product is saved.

```gherkin
When I add 5 items to the product stock
When I remove 5 items from the product stock
When we add 100 items to the product stock
And I add 1 item to the product stock
When I remove 1 item from the product stock
```

Pattern: `/^(I |we )*(add|remove) (\d+) items? (?:to|from) the product stock$/`

Docs: https://webship.co/docs/webship-js/2.0.x/prestashop-step-definitions/when-i-add-5-items-to-the-product-stock

### Then the product stock should be 305

Assert the quantity in stock the product page shows (Stocks tab, "Edit quantity"), as saved.

```gherkin
Then the product stock should be 305
Then the product stock should be 300
And the product stock should be 0
Then the product stock should be 5
Then the product stock should be 1200
```

Pattern: `/^the product stock should be (-?\d+)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/prestashop-step-definitions/then-the-product-stock-should-be-305

### When I set the product reference to "webship_1"

Set the reference of the product (Details tab).

```gherkin
When I set the product reference to "webship_1"
When we set the product reference to "webship_2"
And I set the product reference to "demo_99"
When I set the product reference to ""
When set the product reference to "webship_1"
```

Pattern: `/^(I |we )*set the product reference to "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/prestashop-step-definitions/when-i-set-the-product-reference-to

### When I add the product to the category "Men"

Add the product to a category: open "Choose categories" on the Description tab, find the category with the search box of the dialog, and apply.

```gherkin
When I add the product to the category "Men"
When I add the product to the category "Art"
When we add the product to the category "Stationery"
And I add the product to the category "Accessories"
When add the product to the category "Women"
```

Pattern: `/^(I |we )*add the product to the category "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/prestashop-step-definitions/when-i-add-the-product-to-the-category

### Then the product should be in the category "Men"

Assert that the product page lists, or does not list, a category among the categories of the product (Description tab).

```gherkin
Then the product should be in the category "Men"
Then the product should not be in the category "Art"
And the product should be in the category "Home Accessories"
Then the product should be in the category "Home"
Then the product should not be in the category "Women"
```

Pattern: `/^the product should( not)* be in the category "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/prestashop-step-definitions/then-the-product-should-be-in-the-category

### When I upload the product image "product.png"

Upload an image of the product from the fixtures folder of the suite (`tests/fixtures`), on the Description tab. The back office saves it at once; the step waits until the image is stored.

```gherkin
When I upload the product image "product.png"
When we upload the product image "product.png"
And I upload the product image "product.png"
When I upload the product image "tests/fixtures/product.png"
When upload the product image "product.png"
```

Pattern: `/^(I |we )*upload the product image "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/prestashop-step-definitions/when-i-upload-the-product-image

### Then the product should have 1 image

Assert how many images the product has (Description tab).

```gherkin
Then the product should have 1 image
Then the product should have 2 images
And the product should have 0 images
Then the product should have 3 images
Then the product should have 1 images
```

Pattern: `/^the product should have (\d+) images?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/prestashop-step-definitions/then-the-product-should-have-1-image

### When I put the product online

Put the product online (visible in the shop) or offline, with the switch at the top of the product page. Save the product afterwards.

```gherkin
When I put the product online
When I put the product offline
When we put the product online
And I put the product offline
When put the product online
```

Pattern: `/^(I |we )*put the product (online|offline)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/prestashop-step-definitions/when-i-put-the-product-online

### Then the product should be online

Assert whether the product page shows the product as online or offline.

```gherkin
Then the product should be online
Then the product should be offline
And the product should be online
But the product should be offline
Then the product should be online
```

Pattern: `/^the product should be (online|offline)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/prestashop-step-definitions/then-the-product-should-be-online

### When I save the product

Save the product ("Save") and wait for the product page to load again with the answer of the back office. Fails with a clear message when "Save" is disabled because nothing was changed.

```gherkin
When I save the product
When we save the product
And I save the product
Then I save the product
When save the product
```

Pattern: `/^(I |we )*save the product$/`

Docs: https://webship.co/docs/webship-js/2.0.x/prestashop-step-definitions/when-i-save-the-product

### When I delete the product from its page

Start deleting the product from its page (the menu next to "Go to catalog", "Delete"). The back office asks for a confirmation in a dialog; after it, the products list is shown.

```gherkin
When I delete the product from its page
When we delete the product from its page
And I delete the product from its page
Then I delete the product from its page
When delete the product from its page
```

Pattern: `/^(I |we )*delete the product from its page$/`

Docs: https://webship.co/docs/webship-js/2.0.x/prestashop-step-definitions/when-i-delete-the-product-from-its-page

### When I go back to the catalog

Leave the product page for the products list ("Go to catalog").

```gherkin
When I go back to the catalog
When we go back to the catalog
And I go back to the catalog
Then I go back to the catalog
When go back to the catalog
```

Pattern: `/^(I |we )*go back to the catalog$/`

Docs: https://webship.co/docs/webship-js/2.0.x/prestashop-step-definitions/when-i-go-back-to-the-catalog

### Given no "Webship test mug" is left in "Catalog > Products"

Delete every record of a list of the back office whose row shows the given text, and confirm each dialog: the clean-up of a scenario. Use it at the start (a failed run may have left records) and at the end. It opens the list from the menu, resets its filters, reads its first page and passes when there is nothing to delete. Works for products, categories, customers, cart rules and customer service threads. A product that was created but never saved with a name is listed as "N/A".

```gherkin
Given no "Webship test mug" is left in "Catalog > Products"
Given no "Webship test category" is left in "Catalog > Categories"
Then no "newcomer@example.com" is left in "Customers > Customers"
And no "Webship ten percent" is left in "Catalog > Discounts"
Then no "Webship test message" is left in "Customer Service > Customer Service"
Given no "N/A" is left in "Catalog > Products"
```

Pattern: `/^no "([^"]*)" is left in "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/prestashop-step-definitions/given-no-is-left-in

### When I open the placed order in the back office

Open the page of the order that was placed in the shop earlier in the scenario (the step "I place the order" remembers its reference), from the orders list of the back office.

```gherkin
When I open the placed order in the back office
When we open the placed order in the back office
And I open the placed order in the back office
Then I open the placed order in the back office
When open the placed order in the back office
```

Pattern: `/^(I |we )*open the placed order in the back office$/`

Docs: https://webship.co/docs/webship-js/2.0.x/prestashop-step-definitions/when-i-open-the-placed-order-in-the-back-office

### Then I should see the placed order in the list

Assert that the list of the page (the orders list) shows the order that was placed in the shop earlier in the scenario, by its reference.

```gherkin
Then I should see the placed order in the list
Then we should see the placed order in the list
And I should see the placed order in the list
Then I should not see the placed order in the list
Then should see the placed order in the list
```

Pattern: `/^(I |we )*should( not)* see the placed order in the list$/`

Docs: https://webship.co/docs/webship-js/2.0.x/prestashop-step-definitions/then-i-should-see-the-placed-order-in-the-list

### Then the order page should be titled "KHWLILZLL from John DOE"

Assert the title of the order page: its number, reference and customer, for example "Order #5 KHWLILZLL from John DOE". The text may be a part.

```gherkin
Then the order page should be titled "KHWLILZLL from John DOE"
Then the order page should be titled "Order #5"
And the order page should be titled "from Clara Customer"
Then the order page should be titled "from Greta Guest"
Then the order page should be titled "Order #"
```

Pattern: `/^the order page should be titled "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/prestashop-step-definitions/then-the-order-page-should-be-titled

### When I change the order status to "Payment accepted"

Change the status of the order on its page: choose the status and press "Update status". The back office adds a line to the history of the order.

```gherkin
When I change the order status to "Payment accepted"
When I change the order status to "Canceled"
When we change the order status to "Shipped"
And I change the order status to "Processing in progress"
When I change the order status to "Awaiting check payment"
```

Pattern: `/^(I |we )*change the order status to "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/prestashop-step-definitions/when-i-change-the-order-status-to

### Then the order status should be "Payment accepted"

Assert the current status of the order, as its page shows it.

```gherkin
Then the order status should be "Payment accepted"
Then the order status should be "Awaiting bank wire payment"
And the order status should be "Awaiting check payment"
Then the order status should be "Canceled"
Then the order status should be "Awaiting Cash On Delivery validation"
```

Pattern: `/^the order status should be "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/prestashop-step-definitions/then-the-order-status-should-be

### Then the latest order history entry should be "Payment accepted"

Assert the newest line of the status history of the order: the status and, optionally, the employee who set it (empty when the shop set it).

```gherkin
Then the latest order history entry should be "Payment accepted"
Then the latest order history entry should be "Payment accepted" by "Shop Admin"
And the latest order history entry should be "Awaiting check payment"
Then the latest order history entry should be "Canceled" by "Shop Admin"
Then the latest order history entry should be "Awaiting bank wire payment" by ""
```

Pattern: `/^the latest order history entry should be "([^"]*)"(?: by "([^"]*)")?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/prestashop-step-definitions/then-the-latest-order-history-entry-should-be

### Then the order history should have 2 entries

Assert how many lines the status history of the order has.

```gherkin
Then the order history should have 2 entries
Then the order history should have 1 entry
And the order history should have 3 entries
Then the order history should have 4 entries
Then the order history should have 1 entries
```

Pattern: `/^the order history should have (\d+) entr(?:y|ies)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/prestashop-step-definitions/then-the-order-history-should-have-2-entries

### When I set the order note to "Call the customer before shipping"

Write the private note of the order ("Order private note") and save it. An empty text removes the note.

```gherkin
When I set the order note to "Call the customer before shipping"
When we set the order note to "Gift wrap"
And I set the order note to ""
When I set the order note to "Checked by the Webship suite"
When set the order note to "Fragile"
```

Pattern: `/^(I |we )*set the order note to "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/prestashop-step-definitions/when-i-set-the-order-note-to

### Then the order note should be "Call the customer before shipping"

Assert the private note of the order.

```gherkin
Then the order note should be "Call the customer before shipping"
Then the order note should be ""
And the order note should be "Gift wrap"
Then the order note should be "Checked by the Webship suite"
Then the order note should be "Fragile"
```

Pattern: `/^the order note should be "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/prestashop-step-definitions/then-the-order-note-should-be

### Then the order should contain the product "Mug The best is yet to come"

Assert that the order page lists a product among the products of the order.

```gherkin
Then the order should contain the product "Mug The best is yet to come"
Then the order should contain the product "Mug The adventure begins"
And the order should contain the product "Hummingbird printed t-shirt"
Then the order should not contain the product "Customizable mug"
Then the order should contain the product "demo_11"
```

Pattern: `/^the order should( not)* contain the product "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/prestashop-step-definitions/then-the-order-should-contain-the-product

### When I search the modules for "Banner"

Search the Module manager for a word or several words: the list then shows only the cards that match all of them.

```gherkin
When I search the modules for "Banner"
When we search the modules for "Wire payment"
And I search the modules for "newsletter"
When I search the modules for "ps_banner"
When search the modules for "Search bar"
```

Pattern: `/^(I |we )*search the modules for "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/prestashop-step-definitions/when-i-search-the-modules-for

### Then I should see the module "Banner"

Assert that the Module manager shows, or does not show, the card of a module (after a search, only the matching cards are shown).

```gherkin
Then I should see the module "Banner"
Then I should not see the module "Search bar"
Then we should see the module "ps_banner"
And I should not see the module "Contact form"
Then I should see the module "Wire payment"
```

Pattern: `/^(I |we )*should( not)* see the module "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/prestashop-step-definitions/then-i-should-see-the-module

### When I disable the module "Banner"

Enable or disable an installed module in the Module manager, confirm the dialog a disable asks for, and wait until the card shows the new state. (After a disable the back office can leave a dimmed page behind its closed dialog; the step reloads the Module manager then, as a person has to.)

```gherkin
When I disable the module "Banner"
When I enable the module "Banner"
When we disable the module "ps_banner"
And I enable the module "ps_banner"
When disable the module "Banner"
```

Pattern: `/^(I |we )*(enable|disable) the module "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/prestashop-step-definitions/when-i-disable-the-module

### Then the module "Banner" should be enabled

Assert whether an installed module is enabled or disabled, as its card in the Module manager says.

```gherkin
Then the module "Banner" should be enabled
Then the module "Banner" should be disabled
And the module "ps_banner" should be enabled
Then the module "Wire payment" should be enabled
Then the module "ps_banner" should be disabled
```

Pattern: `/^the module "([^"]*)" should be (enabled|disabled)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/prestashop-step-definitions/then-the-module-should-be-enabled

### Given I am signed in to the shop as "customer"

Sign in to the shop as a customer of the registry (`worldParameters.customers` in cucumber.js), by its handle.

```gherkin
Given I am signed in to the shop as "customer"
Given we are signed in to the shop as "customer"
Given I am signed in to the shop as "shopper"
And I am signed in to the shop as "customer"
Given signed in to the shop as "shopper"
```

Pattern: `/^(I am |we are )?signed in to the shop as "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/prestashop-step-definitions/given-i-am-signed-in-to-the-shop-as

### When I sign in to the shop with "customer@example.com" and "wrong-password"

Send the sign-in form of the shop with an e-mail address and a password, without expecting it to succeed: for the refused sign-in.

```gherkin
When I sign in to the shop with "customer@example.com" and "wrong-password"
When we sign in to the shop with "nobody@example.com" and "Whatever123456789!"
And I sign in to the shop with "customer@example.com" and "x"
When I sign in to the shop with "shopper@example.com" and "nope"
When sign in to the shop with "customer@example.com" and "wrong-password"
```

Pattern: `/^(I |we )*sign in to the shop with "([^"]*)" and "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/prestashop-step-definitions/when-i-sign-in-to-the-shop-with-and

### When I sign out of the shop

Sign out of the shop through the customer menu of the header ("Sign out").

```gherkin
When I sign out of the shop
When we sign out of the shop
And I sign out of the shop
Then I sign out of the shop
When sign out of the shop
```

Pattern: `/^(I |we )*sign out of the shop$/`

Docs: https://webship.co/docs/webship-js/2.0.x/prestashop-step-definitions/when-i-sign-out-of-the-shop

### Then I should be signed in to the shop

Assert that a customer is signed in to the shop, optionally by the name the header shows, or that nobody is. The shop itself is asked (`prestashop.customer.is_logged`).

```gherkin
Then I should be signed in to the shop
Then I should be signed in to the shop as "Clara Customer"
Then I should not be signed in to the shop
And we should be signed in to the shop as "Simon Shopper"
Then we should not be signed in to the shop
```

Pattern: `/^(I |we )*should( not)* be signed in to the shop(?: as "([^"]*)")?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/prestashop-step-definitions/then-i-should-be-signed-in-to-the-shop

### Given I am on the shop "cart" page

Open a page of the shop by its kind: the address is built from the controller name, which is the same in every language of the shop.

```gherkin
Given I am on the shop "cart" page
Given I am on the shop "contact" page
When I go to the shop "registration" page
When we go to the shop "order history" page
Given I am on the shop "addresses" page
```

Pattern: `/^(?:I am on|we are on|I go to|we go to) the shop "(home|sign in|registration|cart|checkout|my account|order history|addresses|new address|contact|identity)" page$/`

Docs: https://webship.co/docs/webship-js/2.0.x/prestashop-step-definitions/given-i-am-on-the-shop-page

### Then I should be on a "category" shop page

Assert the kind of shop page that is shown, as the shop names it (the id of the body): index, category, product, search, cart, checkout, order-confirmation, authentication, registration, my-account, history, order-detail, addresses, address, contact, pagenotfound…

```gherkin
Then I should be on a "category" shop page
Then I should be on a "product" shop page
Then we should be on a "order-confirmation" shop page
And I should be on a "pagenotfound" shop page
Then I should be on a "authentication" shop page
```

Pattern: `/^(I |we )*should be on an? "([^"]*)" shop page$/`

Docs: https://webship.co/docs/webship-js/2.0.x/prestashop-step-definitions/then-i-should-be-on-a-shop-page

### When I open "Clothes" in the shop menu

Open a category from the main menu of the shop: a top entry ("Clothes") or an entry of its submenu ("Clothes > Men"), which opens on hover.

```gherkin
When I open "Clothes" in the shop menu
When I open "Clothes > Men" in the shop menu
When we open "Accessories > Stationery" in the shop menu
And I open "Art" in the shop menu
When I open "Accessories" in the shop menu
```

Pattern: `/^(I |we )*open "([^"]*)" in the shop menu$/`

Docs: https://webship.co/docs/webship-js/2.0.x/prestashop-step-definitions/when-i-open-in-the-shop-menu

### Then the shop breadcrumb should be "Home > Accessories"

Assert the breadcrumb of the shop page, written with " > " between its parts.

```gherkin
Then the shop breadcrumb should be "Home > Accessories"
Then the shop breadcrumb should be "Home > Clothes > Men"
Then the shop breadcrumb should be "Home > Your account > Addresses"
And the shop breadcrumb should be "Home > Cart"
Then the shop breadcrumb should be "Home > Clothes > Men > Hummingbird printed t-shirt"
```

Pattern: `/^the shop breadcrumb should be "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/prestashop-step-definitions/then-the-shop-breadcrumb-should-be

### Then the product list should show 11 products

Assert how many products the product list shows on this page.

```gherkin
Then the product list should show 11 products
Then the product list should show 3 products
Then the product list should show 1 product
And the product list should show 12 products
Then the product list should show 7 products
```

Pattern: `/^the product list should show (\d+) products?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/prestashop-step-definitions/then-the-product-list-should-show-11-products

### Then the product list should announce "There are 11 products."

Assert the sentence above the product list that counts the products found, for example "There are 11 products." The text may be a part of it.

```gherkin
Then the product list should announce "There are 11 products."
Then the product list should announce "There are 3 products."
Then the product list should announce "There is 1 product."
And the product list should announce "There are 19 products."
Then the product list should announce "5 products"
```

Pattern: `/^the product list should announce "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/prestashop-step-definitions/then-the-product-list-should-announce

### Then I should see the product "Customizable mug" in the product list

Assert that the product list shows, or does not show, a product by its name.

```gherkin
Then I should see the product "Customizable mug" in the product list
Then I should not see the product "Hummingbird printed t-shirt" in the product list
Then we should see the product "Mug The adventure begins" in the product list
And I should not see the product "Webship offline product" in the product list
Then I should see the product "Brown bear notebook" in the product list
```

Pattern: `/^(I |we )*should( not)* see the product "([^"]*)" in the product list$/`

Docs: https://webship.co/docs/webship-js/2.0.x/prestashop-step-definitions/then-i-should-see-the-product-in-the-product-list

### Then the first product of the product list should be "Brown bear cushion"

Assert the product at a position of the product list (first, second, third… or last), to check a sort order.

```gherkin
Then the first product of the product list should be "Brown bear cushion"
Then the second product of the product list should be "Brown bear notebook"
Then the last product of the product list should be "Pack Mug + Framed poster"
And the third product of the product list should be "Customizable mug"
Then the first product of the product list should be "Customizable mug"
```

Pattern: `/^the (first|second|third|fourth|fifth|last) product of the product list should be "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/prestashop-step-definitions/then-the-first-product-of-the-product-list-should-be

### When I sort the product list by "Name, A to Z"

Sort the product list by one of the orders of its "Sort by" menu.

```gherkin
When I sort the product list by "Name, A to Z"
When I sort the product list by "Price, low to high"
When we sort the product list by "Price, high to low"
And I sort the product list by "Name, Z to A"
When I sort the product list by "Relevance"
```

Pattern: `/^(I |we )*sort the product list by "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/prestashop-step-definitions/when-i-sort-the-product-list-by

### Then the product list should be sorted by "Name, A to Z"

Assert the sort order the product list says it uses.

```gherkin
Then the product list should be sorted by "Name, A to Z"
Then the product list should be sorted by "Relevance"
And the product list should be sorted by "Price, low to high"
Then the product list should be sorted by "Price, high to low"
Then the product list should be sorted by "Name, Z to A"
```

Pattern: `/^the product list should be sorted by "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/prestashop-step-definitions/then-the-product-list-should-be-sorted-by

### When I filter the product list by "Categories" with "Stationery"

Filter the product list with one option of a filter of the "Filter By" block (the filter is opened first, when it is folded).

```gherkin
When I filter the product list by "Categories" with "Stationery"
When I filter the product list by "Color" with "White"
When we filter the product list by "Brand" with "Graphic Corner"
And I filter the product list by "Composition" with "Ceramic"
When I filter the product list by "Availability" with "In stock"
```

Pattern: `/^(I |we )*filter the product list by "([^"]*)" with "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/prestashop-step-definitions/when-i-filter-the-product-list-by-with

### Then the active filters should include "Categories: Stationery"

Assert that the product list shows, or does not show, an active filter ("Categories: Stationery").

```gherkin
Then the active filters should include "Categories: Stationery"
Then the active filters should not include "Categories: Stationery"
And the active filters should include "Color: White"
Then the active filters should include "Brand: Graphic Corner"
Then the active filters should not include "Color: Black"
```

Pattern: `/^the active filters should( not)* include "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/prestashop-step-definitions/then-the-active-filters-should-include

### When I remove the active filter "Categories: Stationery"

Remove an active filter of the product list by pressing its chip.

```gherkin
When I remove the active filter "Categories: Stationery"
When we remove the active filter "Color: White"
And I remove the active filter "Brand: Graphic Corner"
When I remove the active filter "Composition: Ceramic"
When remove the active filter "Availability: In stock"
```

Pattern: `/^(I |we )*remove the active filter "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/prestashop-step-definitions/when-i-remove-the-active-filter

### When I go to the next page of the product list

Go to the next page, the previous page or a numbered page of the product list.

```gherkin
When I go to the next page of the product list
When I go to the previous page of the product list
When I go to page 2 of the product list
And we go to page 1 of the product list
When we go to the next page of the product list
```

Pattern: `/^(I |we )*go to (?:the (next|previous) page|page (\d+)) of the product list$/`

Docs: https://webship.co/docs/webship-js/2.0.x/prestashop-step-definitions/when-i-go-to-the-next-page-of-the-product-list

### Then the product list should be on page 2

Assert the page of the product list that is shown, by its number.

```gherkin
Then the product list should be on page 2
Then the product list should be on page 1
And the product list should be on page 2
Then the product list should be on page 3
But the product list should be on page 1
```

Pattern: `/^the product list should be on page (\d+)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/prestashop-step-definitions/then-the-product-list-should-be-on-page-2

### When I search the shop for "mug"

Search the shop: type the words in the search box of the header and press Enter. The shop answers with the search results page.

```gherkin
When I search the shop for "mug"
When we search the shop for "notebook"
And I search the shop for "zzzznothing"
When I search the shop for "Hummingbird printed t-shirt"
When search the shop for "cushion"
```

Pattern: `/^(I |we )*search the shop for "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/prestashop-step-definitions/when-i-search-the-shop-for

### When I type "mug" in the shop search

Type words in the search box of the header without sending them, to see the suggestions the shop offers while typing.

```gherkin
When I type "mug" in the shop search
When we type "note" in the shop search
And I type "cushion" in the shop search
When I type "Humm" in the shop search
When type "poster" in the shop search
```

Pattern: `/^(I |we )*type "([^"]*)" in the shop search$/`

Docs: https://webship.co/docs/webship-js/2.0.x/prestashop-step-definitions/when-i-type-in-the-shop-search

### Then the search suggestions should include "Customizable mug"

Assert that the suggestions under the search box include, or do not include, a product.

```gherkin
Then the search suggestions should include "Customizable mug"
Then the search suggestions should not include "Hummingbird printed t-shirt"
And the search suggestions should include "Mug The adventure begins"
Then the search suggestions should include "Brown bear notebook"
Then the search suggestions should not include "Mountain fox cushion"
```

Pattern: `/^the search suggestions should( not)* include "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/prestashop-step-definitions/then-the-search-suggestions-should-include

### When I open the product "Hummingbird printed t-shirt"

Open the page of a product by pressing its name on a product card of the current page (the home page, a category, the search results).

```gherkin
When I open the product "Hummingbird printed t-shirt"
When we open the product "Customizable mug"
And I open the product "Mug The adventure begins"
When I open the product "Brown bear notebook"
When open the product "Mountain fox cushion"
```

Pattern: `/^(I |we )*open the product "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/prestashop-step-definitions/when-i-open-the-product

### When I choose "M" for the product option "Size"

Choose a value for an option of the product (a combination): a size in a list, a color among swatches. The page loads the combination and changes its address.

```gherkin
When I choose "M" for the product option "Size"
When I choose "Black" for the product option "Color"
When we choose "L" for the product option "Size"
And I choose "White" for the product option "Color"
When I choose "Ruled" for the product option "Paper Type"
```

Pattern: `/^(I |we )*choose "([^"]*)" for the product option "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/prestashop-step-definitions/when-i-choose-for-the-product-option

### Then the product option "Size" should be "M"

Assert the value the product page shows as chosen for an option.

```gherkin
Then the product option "Size" should be "M"
Then the product option "Color" should be "Black"
And the product option "Size" should be "S"
Then the product option "Color" should be "White"
Then the product option "Paper Type" should be "Ruled"
```

Pattern: `/^the product option "([^"]*)" should be "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/prestashop-step-definitions/then-the-product-option-should-be

### When I set the quantity to buy to 2

Set the quantity to buy on the product page.

```gherkin
When I set the quantity to buy to 2
When we set the quantity to buy to 1
And I set the quantity to buy to 10
When I set the quantity to buy to 3
When set the quantity to buy to 5
```

Pattern: `/^(I |we )*set the quantity to buy to (\d+)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/prestashop-step-definitions/when-i-set-the-quantity-to-buy-to-2

### Then the price of the product should be "$19.12"

Assert the price the product page shows for the product (the current price, after a discount), as the page writes it.

```gherkin
Then the price of the product should be "$19.12"
Then the price of the product should be "$11.90"
And the price of the product should be "$28.72"
Then the price of the product should be "$13.90"
Then the price of the product should be "$35.00"
```

Pattern: `/^the price of the product should be "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/prestashop-step-definitions/then-the-price-of-the-product-should-be

### When I add the product to the cart

Add the product of the product page to the cart ("Add to cart") and wait for the dialog that confirms it.

```gherkin
When I add the product to the cart
When we add the product to the cart
And I add the product to the cart
Then I add the product to the cart
When add the product to the cart
```

Pattern: `/^(I |we )*add the product to the cart$/`

Docs: https://webship.co/docs/webship-js/2.0.x/prestashop-step-definitions/when-i-add-the-product-to-the-cart

### Then the cart dialog should show "Hummingbird printed t-shirt"

Assert that the dialog shown after "Add to cart" contains a text: the name of the product, an option ("Size: M"), the quantity ("Quantity: 2") or the count ("There are 2 items in your cart.").

```gherkin
Then the cart dialog should show "Hummingbird printed t-shirt"
Then the cart dialog should show "Size: M"
Then the cart dialog should show "Quantity: 2"
And the cart dialog should show "There are 2 items in your cart."
Then the cart dialog should show "Added to your cart"
```

Pattern: `/^the cart dialog should show "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/prestashop-step-definitions/then-the-cart-dialog-should-show

### When I continue shopping from the cart dialog

Leave the cart dialog: keep shopping on the same page ("Continue shopping"), or go on to the cart ("Proceed to checkout").

```gherkin
When I continue shopping from the cart dialog
When I proceed to checkout from the cart dialog
When we continue shopping from the cart dialog
And I proceed to checkout from the cart dialog
When proceed to checkout from the cart dialog
```

Pattern: `/^(I |we )*(continue shopping|proceed to checkout) from the cart dialog$/`

Docs: https://webship.co/docs/webship-js/2.0.x/prestashop-step-definitions/when-i-continue-shopping-from-the-cart-dialog

### Given my cart is empty

Empty the cart of the visitor: open the cart page and remove every line. A cart is kept for a signed-in customer between sessions, so a scenario that needs an empty cart starts with this step.

```gherkin
Given my cart is empty
Given our cart is empty
And my cart is empty
When my cart is empty
Then my cart is empty
```

Pattern: `/^(my|our) cart is empty$/`

Docs: https://webship.co/docs/webship-js/2.0.x/prestashop-step-definitions/given-my-cart-is-empty

### Then the cart should contain "Hummingbird printed t-shirt"

Assert that the cart page lists, or does not list, a product.

```gherkin
Then the cart should contain "Hummingbird printed t-shirt"
Then the cart should not contain "Customizable mug"
And the cart should contain "Mug The best is yet to come"
Then the cart should contain "Mug The adventure begins"
Then the cart should not contain "Hummingbird printed t-shirt"
```

Pattern: `/^the cart should( not)* contain "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/prestashop-step-definitions/then-the-cart-should-contain

### Then the cart should hold 2 items

Assert how many items the cart holds (the sum of the quantities), as the shop itself counts them.

```gherkin
Then the cart should hold 2 items
Then the cart should hold 1 item
Then the cart should hold 0 items
And the cart should hold 4 items
Then the cart should hold 3 items
```

Pattern: `/^the cart should hold (\d+) items?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/prestashop-step-definitions/then-the-cart-should-hold-2-items

### When I change the cart quantity of "Hummingbird printed t-shirt" to 3

Change the quantity of a line of the cart page: type the number and press Enter. The cart updates in place.

```gherkin
When I change the cart quantity of "Hummingbird printed t-shirt" to 3
When we change the cart quantity of "Customizable mug" to 1
And I change the cart quantity of "Mug The best is yet to come" to 2
When I change the cart quantity of "Mug The adventure begins" to 5
When change the cart quantity of "Hummingbird printed t-shirt" to 2
```

Pattern: `/^(I |we )*change the cart quantity of "([^"]*)" to (\d+)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/prestashop-step-definitions/when-i-change-the-cart-quantity-of-to-3

### Then the cart quantity of "Hummingbird printed t-shirt" should be 3

Assert the quantity of a line of the cart page.

```gherkin
Then the cart quantity of "Hummingbird printed t-shirt" should be 3
Then the cart quantity of "Customizable mug" should be 1
And the cart quantity of "Mug The best is yet to come" should be 2
Then the cart quantity of "Mug The adventure begins" should be 5
Then the cart quantity of "Hummingbird printed t-shirt" should be 2
```

Pattern: `/^the cart quantity of "([^"]*)" should be (\d+)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/prestashop-step-definitions/then-the-cart-quantity-of-should-be-3

### When I remove "Hummingbird printed t-shirt" from the cart

Remove a product from the cart page with the "Remove" link of its line.

```gherkin
When I remove "Hummingbird printed t-shirt" from the cart
When we remove "Customizable mug" from the cart
And I remove "Mug The best is yet to come" from the cart
When I remove "Mug The adventure begins" from the cart
When remove "Hummingbird printed t-shirt" from the cart
```

Pattern: `/^(I |we )*remove "([^"]*)" from the cart$/`

Docs: https://webship.co/docs/webship-js/2.0.x/prestashop-step-definitions/when-i-remove-from-the-cart

### Then the cart should be empty

Assert that the cart page says the cart is empty.

```gherkin
Then the cart should be empty
And the cart should be empty
But the cart should be empty
Then the cart should be empty
And the cart should be empty
```

Pattern: `/^the cart should be empty$/`

Docs: https://webship.co/docs/webship-js/2.0.x/prestashop-step-definitions/then-the-cart-should-be-empty

### When I apply the voucher "WEBSHIP10"

Apply a voucher (a cart rule code) on the cart page: open "Promo code", type the code and press "Apply". A refused code shows a field error.

```gherkin
When I apply the voucher "WEBSHIP10"
When we apply the voucher "NOPE"
And I apply the voucher "WEBSHIP10"
When I apply the voucher "SUMMER"
When apply the voucher "WEBSHIP10"
```

Pattern: `/^(I |we )*apply the voucher "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/prestashop-step-definitions/when-i-apply-the-voucher

### Then the cart should have the voucher "Webship ten percent"

Assert that the cart lists, or does not list, an applied voucher by the name of its cart rule.

```gherkin
Then the cart should have the voucher "Webship ten percent"
Then the cart should not have the voucher "Webship ten percent"
And the cart should have the voucher "Summer sale"
Then the cart should not have the voucher "Summer sale"
But the cart should not have the voucher "Webship ten percent"
```

Pattern: `/^the cart should( not)* have the voucher "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/prestashop-step-definitions/then-the-cart-should-have-the-voucher

### When I remove the voucher "Webship ten percent"

Remove an applied voucher from the cart.

```gherkin
When I remove the voucher "Webship ten percent"
When we remove the voucher "Summer sale"
And I remove the voucher "Webship ten percent"
Then I remove the voucher "Webship ten percent"
When remove the voucher "Summer sale"
```

Pattern: `/^(I |we )*remove the voucher "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/prestashop-step-definitions/when-i-remove-the-voucher

### Then the cart summary should show "Total (tax incl.)" as "$45.24"

Assert a line of the cart summary: its label and its amount, as the cart writes them ("Total (tax incl.)" and "$45.24", "Shipping" and "$7.00", "Discount(s)" and "-$7.65").

```gherkin
Then the cart summary should show "Total (tax incl.)" as "$45.24"
Then the cart summary should show "Shipping" as "$7.00"
And the cart summary should show "Discount(s)" as "-$7.65"
Then the cart summary should show "2 items" as "$38.24"
Then the cart summary should show "Total (tax excl.)" as "$83.48"
```

Pattern: `/^the cart summary should show "([^"]*)" as "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/prestashop-step-definitions/then-the-cart-summary-should-show-as

### When I proceed to checkout

Go on from the cart page to the checkout ("Proceed to checkout").

```gherkin
When I proceed to checkout
When we proceed to checkout
And I proceed to checkout
Then I proceed to checkout
When proceed to checkout
```

Pattern: `/^(I |we )*proceed to checkout$/`

Docs: https://webship.co/docs/webship-js/2.0.x/prestashop-step-definitions/when-i-proceed-to-checkout

### Then the checkout step should be "Personal Information"

Assert which step of the checkout is open.

```gherkin
Then the checkout step should be "Personal Information"
Then the checkout step should be "Addresses"
Then the checkout step should be "Shipping Method"
And the checkout step should be "Payment"
Then the checkout step should be "addresses"
```

Pattern: `/^the checkout step should be "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/prestashop-step-definitions/then-the-checkout-step-should-be

### When I fill in the checkout field "First name" with "Greta"

Fill in a text field of the open checkout step, by its label ("First name", "Email", "Address", "City", "Zip/Postal Code"…).

```gherkin
When I fill in the checkout field "First name" with "Greta"
When I fill in the checkout field "Email" with "guest-buyer@example.com"
When we fill in the checkout field "Address" with "1 Test Lane"
And I fill in the checkout field "Zip/Postal Code" with "33133"
When I fill in the checkout field "City" with "Miami"
```

Pattern: `/^(I |we )*fill in the checkout field "([^"]*)" with "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/prestashop-step-definitions/when-i-fill-in-the-checkout-field-with

### When I select "Florida" for the checkout field "State"

Choose an option of a list field of the open checkout step, by its label ("State", "Country").

```gherkin
When I select "Florida" for the checkout field "State"
When we select "United States" for the checkout field "Country"
And I select "Texas" for the checkout field "State"
When I select "New York" for the checkout field "State"
When select "Florida" for the checkout field "State"
```

Pattern: `/^(I |we )*select "([^"]*)" for the checkout field "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/prestashop-step-definitions/when-i-select-for-the-checkout-field

### When I tick the checkout box "Customer data privacy"

Tick a consent or an option of the open checkout step, by the start of its label ("Customer data privacy", "I agree to the terms and conditions and the privacy policy", "Sign up for our newsletter").

```gherkin
When I tick the checkout box "Customer data privacy"
When I tick the checkout box "I agree to the terms and conditions and the privacy policy"
When we tick the checkout box "Sign up for our newsletter"
And I tick the checkout box "Receive offers from our partners"
When tick the checkout box "Customer data privacy"
```

Pattern: `/^(I |we )*tick the checkout box "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/prestashop-step-definitions/when-i-tick-the-checkout-box

### When I choose the delivery address "Home"

Choose one of the saved addresses of the customer as the delivery address, by its alias, on the Addresses step.

```gherkin
When I choose the delivery address "Home"
When we choose the delivery address "Office"
And I choose the delivery address "Home"
When I choose the delivery address "My Address"
When choose the delivery address "Office"
```

Pattern: `/^(I |we )*choose the delivery address "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/prestashop-step-definitions/when-i-choose-the-delivery-address

### When I choose the delivery option "My carrier"

Choose a delivery option (a carrier) by its name on the Shipping Method step.

```gherkin
When I choose the delivery option "My carrier"
When we choose the delivery option "Click and collect"
And I choose the delivery option "My carrier"
When I choose the delivery option "My cheap carrier"
When choose the delivery option "My carrier"
```

Pattern: `/^(I |we )*choose the delivery option "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/prestashop-step-definitions/when-i-choose-the-delivery-option

### When I continue the checkout

Confirm the open checkout step and go to the next one (its "Continue" button), then wait for the next step to open. Fails with what the browser or the shop said when the step refuses to continue.

```gherkin
When I continue the checkout
When we continue the checkout
And I continue the checkout
Then I continue the checkout
When continue the checkout
```

Pattern: `/^(I |we )*continue the checkout$/`

Docs: https://webship.co/docs/webship-js/2.0.x/prestashop-step-definitions/when-i-continue-the-checkout

### When I choose the payment method "Pay by bank wire"

Choose a payment method on the Payment step, by the label of its option ("Pay by bank wire", "Pay by Check", "Pay by Cash on Delivery").

```gherkin
When I choose the payment method "Pay by bank wire"
When I choose the payment method "Pay by Check"
When we choose the payment method "Pay by Cash on Delivery"
And I choose the payment method "Pay by bank wire"
When choose the payment method "Pay by Check"
```

Pattern: `/^(I |we )*choose the payment method "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/prestashop-step-definitions/when-i-choose-the-payment-method

### When I accept the terms of service

Accept the terms of service on the Payment step (the box "I agree to the terms of service…").

```gherkin
When I accept the terms of service
When we accept the terms of service
And I accept the terms of service
Then I accept the terms of service
When accept the terms of service
```

Pattern: `/^(I |we )*accept the terms of service$/`

Docs: https://webship.co/docs/webship-js/2.0.x/prestashop-step-definitions/when-i-accept-the-terms-of-service

### Then the place order button should be disabled

Assert whether the "Place Order" button of the Payment step can be pressed: it stays disabled until a payment method is chosen and the terms are accepted.

```gherkin
Then the place order button should be disabled
Then the place order button should be enabled
And the place order button should be disabled
But the place order button should be enabled
Then the place order button should be disabled
```

Pattern: `/^the place order button should be (enabled|disabled)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/prestashop-step-definitions/then-the-place-order-button-should-be-disabled

### When I place the order

Place the order ("Place Order") and wait for the order confirmation page. The step remembers the reference of the order for the steps that speak of "the placed order".

```gherkin
When I place the order
When we place the order
And I place the order
Then I place the order
When place the order
```

Pattern: `/^(I |we )*place the order$/`

Docs: https://webship.co/docs/webship-js/2.0.x/prestashop-step-definitions/when-i-place-the-order

### Then the order should be confirmed

Assert that the order confirmation page is shown ("Your order is confirmed").

```gherkin
Then the order should be confirmed
And the order should be confirmed
But the order should be confirmed
Then the order should be confirmed
And the order should be confirmed
```

Pattern: `/^the order should be confirmed$/`

Docs: https://webship.co/docs/webship-js/2.0.x/prestashop-step-definitions/then-the-order-should-be-confirmed

### Then the order confirmation should show "Payment method: Bank transfer"

Assert a detail of the order confirmation page, as it is written under "Order details" ("Payment method: Bank transfer", "Shipping method: My carrier") or anywhere else on the page.

```gherkin
Then the order confirmation should show "Payment method: Bank transfer"
Then the order confirmation should show "Shipping method: My carrier"
And the order confirmation should show "Mug The best is yet to come"
Then the order confirmation should show "Payment method: Payments by check"
Then the order confirmation should show "An email has been sent to the guest-buyer@example.com address."
```

Pattern: `/^the order confirmation should show "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/prestashop-step-definitions/then-the-order-confirmation-should-show

### Then my order history should list the placed order

Assert that the order history of the customer lists the order placed earlier in the scenario, optionally with a status.

```gherkin
Then my order history should list the placed order
Then my order history should list the placed order as "Awaiting check payment"
Then our order history should list the placed order as "Payment accepted"
And my order history should list the placed order as "Canceled"
Then our order history should list the placed order
```

Pattern: `/^(my|our) order history should list the placed order(?: as "([^"]*)")?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/prestashop-step-definitions/then-my-order-history-should-list-the-placed-order

### When I open the placed order in my order history

Open the details of the order placed earlier in the scenario from the order history of the customer.

```gherkin
When I open the placed order in my order history
When we open the placed order in our order history
And I open the placed order in my order history
Then I open the placed order in my order history
When open the placed order in my order history
```

Pattern: `/^(I |we )*open the placed order in (?:my|our) order history$/`

Docs: https://webship.co/docs/webship-js/2.0.x/prestashop-step-definitions/when-i-open-the-placed-order-in-my-order-history

### Then I should see the address "Home"

Assert that the address book of the customer shows, or does not show, an address by its alias.

```gherkin
Then I should see the address "Home"
Then I should not see the address "Office"
Then we should see the address "Office"
And I should not see the address "Webship office"
Then I should see the address "My Address"
```

Pattern: `/^(I |we )*should( not)* see the address "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/prestashop-step-definitions/then-i-should-see-the-address

### Given I have no address "Office"

Make sure the address book of the signed-in customer holds no address with the given alias: open the page "Addresses" and delete every one that has it. For the start of a scenario that adds such an address, in case an earlier run stopped before removing it.

```gherkin
Given I have no address "Office"
Given we have no address "Office"
And I have no address "Webship office"
Given I have no address "Second home"
Then I have no address "Office"
```

Pattern: `/^(?:I|we) have no address "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/prestashop-step-definitions/given-i-have-no-address

### When I delete the address "Office"

Edit or delete an address of the address book of the customer, by its alias. Deleting is immediate: the shop asks for no confirmation.

```gherkin
When I delete the address "Office"
When I edit the address "Home"
When we delete the address "Webship office"
And I edit the address "Office"
When delete the address "Office"
```

Pattern: `/^(I |we )*(edit|delete) the address "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/prestashop-step-definitions/when-i-delete-the-address

### When I fill in the shop field "Alias" with "Office"

Fill in a field of the form of the page in the shop, by its label, inside the main content: the address form, the registration form, the contact form. (The checkout has its own step, which looks in the open checkout step.)

```gherkin
When I fill in the shop field "Alias" with "Office"
When I fill in the shop field "Message" with "Where is my order?"
When we fill in the shop field "Email address" with "customer@example.com"
And I fill in the shop field "Zip/Postal Code" with "33601"
When I fill in the shop field "Password" with "Newcomer123456789!"
```

Pattern: `/^(I |we )*fill in the shop field "([^"]*)" with "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/prestashop-step-definitions/when-i-fill-in-the-shop-field-with

### When I select "Florida" for the shop field "State"

Choose an option of a list field of the form of the page in the shop, by its label ("State", "Country", "Subject").

```gherkin
When I select "Florida" for the shop field "State"
When I select "Webmaster" for the shop field "Subject"
When we select "United States" for the shop field "Country"
And I select "Customer service" for the shop field "Subject"
When select "Texas" for the shop field "State"
```

Pattern: `/^(I |we )*select "([^"]*)" for the shop field "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/prestashop-step-definitions/when-i-select-for-the-shop-field

### When I tick the shop box "Customer data privacy"

Tick a box of the form of the page in the shop, by the start of its label (the consents of the registration form).

```gherkin
When I tick the shop box "Customer data privacy"
When I tick the shop box "I agree to the terms and conditions and the privacy policy"
When we tick the shop box "Sign up for our newsletter"
And I tick the shop box "Receive offers from our partners"
When tick the shop box "Customer data privacy"
```

Pattern: `/^(I |we )*tick the shop box "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/prestashop-step-definitions/when-i-tick-the-shop-box

### When I send the shop form

Send the form of the page in the shop with its own button ("Save" of an address, "Create account" of the registration, "Send your message" of the contact page) and wait for the answer.

```gherkin
When I send the shop form
When we send the shop form
And I send the shop form
Then I send the shop form
When send the shop form
```

Pattern: `/^(I |we )*send the shop form$/`

Docs: https://webship.co/docs/webship-js/2.0.x/prestashop-step-definitions/when-i-send-the-shop-form
