# @webship-js/magento-steps

> Source: @webship-js/magento-steps 2.0.6 (npm, MIT), https://github.com/webship/magento-steps. Generated 2027-01-01 by scripts/refresh-knowledge.sh.

## Contents

- When I open the product "24-MB01" in the admin panel
- When I add the image "pixel.png" to the product gallery
- Then the product gallery should have 1 image
- When I select the "Gear" category in the tree
- Then I should see the "Gear" category in the tree
- When I open the order "000000003" in the admin panel
- Then I should see the last placed order in the orders grid
- Then the order status should be "Pending"
- When I add the order comment "Checked by the test suite"
- Then I should see the order comment "Checked by the test suite"
- When I invoice the order
- When I put the order on hold
- When I open the customer "customer@example.com" in the admin panel
- When I go to the "general" configuration section
- When I set the "Store Name" configuration field of "Store Information" to "Test Store"
- Then the "Store Name" configuration field of "Store Information" should be "Test Store"
- Then no cache type should be invalidated
- When I flush the cache
- Then every index should be ready
- When I rebuild the invalid indexes
- Given there is no product "TEST-SKU-1"
- Given there is no category "Test Category"
- Then the confirmation should be closed
- Given I am logged in to the admin panel as "admin"
- When I log in to the admin panel with the username "admin" and the password "wrong-password"
- When I log out of the admin panel
- Given I am not logged in to the admin panel
- Then I should be logged in to the admin panel
- When I go to the "products" admin page
- Then the admin page title should be "Products"
- Then I should see the "Sales" admin menu
- When I open the "Catalog > Products" admin menu item
- Then I should see the access denied page
- When I click the "Add New Page" page action
- When I search the grid for "Joust Duffle Bag"
- When I filter the grid by "Name" with "Tank"
- When I clear the grid filters
- Then the grid should show 19 records
- Then the grid should have 20 rows
- Then I should see the "Joust Duffle Bag" grid row
- Then the "Status" column of the "Joust Duffle Bag" grid row should be "Enabled"
- When I sort the grid by "Name" ascending
- Then the grid should be sorted by "Name" ascending
- When I go to the next page of the grid
- Then the grid should be on page 2
- When I show 50 grid rows per page
- When I select the "Joust Duffle Bag" grid row
- When I run the "Delete" grid action
- When I open the "Joust Duffle Bag" grid row
- When I set the "Product Name" form field to "Test Bag"
- When I turn the "Enable Product" form switch off
- Then the "SKU" form field should be "TEST-SKU-1"
- When I choose "Bags" in the "Categories" form field
- When I open the "Images And Videos" form section
- When I open the "Invoices" admin tab
- Then I should see the form error "This is a required field." for the "Product Name" field
- When I save the form
- Given I am logged in as the customer "customer"
- When I log in to the store with the email "customer@example.com" and the password "wrong"
- When I log out of the store
- Then I should be logged in to the store
- When I open the "Gear > Bags" store menu item
- Then the breadcrumbs should be "Home > Gear > Bags"
- Then the product list should have 15 products
- Then I should see the product "Joust Duffle Bag" in the product list
- When I open the product "Joust Duffle Bag" from the product list
- When I sort the product list by "Price"
- When I set the product list direction to descending
- Then the product list should be ordered by price ascending
- When I view the product list as a list
- Then the product list should be shown as a list
- When I go to the next page of the product list
- Then the product list should be on page 2
- When I filter the product list by "Activity" with "Yoga"
- Then the product list should be filtered by "Activity" with "Yoga"
- When I clear the product list filters
- When I search the store for "yoga"
- When I type "yog" in the store search
- Then I should see the search suggestion "yoga"
- When I choose the "Size" option "M"
- Then the "Size" option should be "M"
- When I set the product quantity to 2
- When I add the product to the cart
- Then the product price should be "$34.00"
- When I open the "Reviews" product tab
- Then the mini cart should show 1 item
- When I open the mini cart
- Then the mini cart should contain "Joust Duffle Bag"
- When I go to the cart
- Given my cart is empty
- Then the cart should contain "Joust Duffle Bag"
- When I change the cart quantity of "Joust Duffle Bag" to 3
- Then the cart quantity of "Joust Duffle Bag" should be 3
- When I remove "Joust Duffle Bag" from the cart
- Then the cart subtotal should be "$34.00"
- When I apply the coupon "TEST10"
- When I cancel the coupon
- When I estimate shipping to "United States", "Texas", "78701"
- When I choose the "Flat Rate" shipping method
- When I fill in the checkout email with "guest@example.com"
- When I fill in the shipping address:
- When I continue to the payment step
- Then the checkout should be on the shipping step
- When I choose the "Check / Money order" payment method
- When I place the order
- Then I should see the order confirmation
- When I go to my "orders" account page
- Then my order history should list the last placed order
- When I add the address:
- Then my address book should contain "9 Test Road"
- When I delete the address "9 Test Road"
- Given my address book has no address "9 Test Road"
- When I add the product to my wish list
- Then my wish list should contain "Joust Duffle Bag"
- When I remove "Joust Duffle Bag" from my wish list
- Then the comparison list should contain "Joust Duffle Bag"
- When I empty the comparison list
- When I review the product with 4 stars, the summary "Good bag" and the text "It holds everything."
- When I subscribe "reader@example.com" to the newsletter
- When I fill in the "First Name" store field with "Mia"
- When I press the "Create an Account" store button
- Then I should see the field error "This is a required field."
- Then I should see the success message "You saved the product."
- Then I should see a success message
- Then I should see the confirmation "Are you sure you want to delete this category?"
- When I confirm the action
- When I dismiss the confirmation
- When I wait for the page to settle

Cucumber step definitions for testing Magento Open Source stores with webship-js: the admin panel (session, menu, grids, forms, catalog, orders, customers, cart price rules, content, configuration, cache and index, permissions) and the storefront (catalog, layered navigation, search, product page, cart, checkout, customer account, wish list, compare, reviews, newsletter).

- Install: `npm install --save-dev @webship-js/magento-steps`
- npm: https://www.npmjs.com/package/@webship-js/magento-steps
- Source: https://github.com/webship/magento-steps
- Docs: https://webship.co/docs/webship-js/2.0.x/magento-step-definitions
- Load it: add `'node_modules/@webship-js/magento-steps/tests/step-definitions/*.steps.js'` to `require` in cucumber.js, after the webship-js steps (the pack's README has the details).

## Steps (128)

### When I open the product "24-MB01" in the admin panel

Open the edit form of a product by its SKU: the products grid is searched for the SKU and the row is opened.

```gherkin
When I open the product "24-MB01" in the admin panel
When I open the product "TEST-SKU-1" in the admin panel
And I open the product "WS12" in the admin panel
When we open the product "24-MB01" in the admin panel
When open the product "24-WG080" in the admin panel
```

Pattern: `/^(I |we )*open the product "([^"]*)" in the admin panel$/`

Docs: https://webship.co/docs/webship-js/2.0.x/magento-step-definitions/when-i-open-the-product-in-the-admin-panel

### When I add the image "pixel.png" to the product gallery

Upload an image file to the gallery of the product form ("Images And Videos"). The file is looked up in `tests/fixtures/` of the project, then of this pack.

```gherkin
When I add the image "pixel.png" to the product gallery
And I add the image "pixel.png" to the product gallery
When we add the image "pixel.png" to the product gallery
When I add the image "photo.jpg" to the product gallery
When add the image "pixel.png" to the product gallery
```

Pattern: `/^(I |we )*add the image "([^"]*)" to the product gallery$/`

Docs: https://webship.co/docs/webship-js/2.0.x/magento-step-definitions/when-i-add-the-image-to-the-product-gallery

### Then the product gallery should have 1 image

Assert how many images the gallery of the product form holds.

```gherkin
Then the product gallery should have 1 image
Then the product gallery should have 0 images
And the product gallery should have 2 images
Then the product gallery should have 3 images
Then the product gallery should have 5 images
```

Pattern: `/^the product gallery should have (\d+) images?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/magento-step-definitions/then-the-product-gallery-should-have-1-image

### When I select the "Gear" category in the tree

Select a category in the tree of the Categories page by its name; its form opens on the right.

```gherkin
When I select the "Gear" category in the tree
When I select the "Bags" category in the tree
And I select the "Default Category" category in the tree
When we select the "Women" category in the tree
When select the "Sale" category in the tree
```

Pattern: `/^(I |we )*select the "([^"]*)" category in the tree$/`

Docs: https://webship.co/docs/webship-js/2.0.x/magento-step-definitions/when-i-select-the-category-in-the-tree

### Then I should see the "Gear" category in the tree

Assert a category is (or is not) in the tree of the Categories page.

```gherkin
Then I should see the "Gear" category in the tree
Then I should not see the "Test Category" category in the tree
And I should see the "Bags" category in the tree
Then we should see the "Women" category in the tree
Then should not see the "Old Stuff" category in the tree
```

Pattern: `/^(I |we )*should( not)* see the "([^"]*)" category in the tree$/`

Docs: https://webship.co/docs/webship-js/2.0.x/magento-step-definitions/then-i-should-see-the-category-in-the-tree

### When I open the order "000000003" in the admin panel

Open the view page of an order in the admin panel: the orders grid is searched for the order number and its "View" link is followed. "The last placed order" is the one the scenario placed on the storefront.

```gherkin
When I open the order "000000003" in the admin panel
When I open the last placed order in the admin panel
And I open the order "000000001" in the admin panel
When we open the last placed order in the admin panel
When open the order "000000002" in the admin panel
```

Pattern: `/^(I |we )*open (?:the order "([^"]*)"|the last placed order) in the admin panel$/`

Docs: https://webship.co/docs/webship-js/2.0.x/magento-step-definitions/when-i-open-the-order-in-the-admin-panel

### Then I should see the last placed order in the orders grid

Assert the last placed order is (or is not) in the orders grid of the admin panel: the round trip from the storefront checkout to the back office.

```gherkin
Then I should see the last placed order in the orders grid
And I should see the last placed order in the orders grid
Then we should see the last placed order in the orders grid
Then I should not see the last placed order in the orders grid
Then should see the last placed order in the orders grid
```

Pattern: `/^(I |we )*should( not)* see the last placed order in the orders grid$/`

Docs: https://webship.co/docs/webship-js/2.0.x/magento-step-definitions/then-i-should-see-the-last-placed-order-in-the-orders-grid

### Then the order status should be "Pending"

Assert the status of the order on its view page ("Pending", "Processing", "Complete", "Closed", "Canceled", "On Hold").

```gherkin
Then the order status should be "Pending"
Then the order status should be "Processing"
And the order status should be "Complete"
Then the order status should not be "Canceled"
Then the order status should be "On Hold"
```

Pattern: `/^the order status should( not)* be "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/magento-step-definitions/then-the-order-status-should-be

### When I add the order comment "Checked by the test suite"

Add a comment to the order ("Notes for this Order" on the Information tab) and wait for it to show in the list.

```gherkin
When I add the order comment "Checked by the test suite"
And I add the order comment "Customer called"
When we add the order comment "Waiting for stock"
When I add the order comment "Packed"
When add the order comment "Second note"
```

Pattern: `/^(I |we )*add the order comment "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/magento-step-definitions/when-i-add-the-order-comment

### Then I should see the order comment "Checked by the test suite"

Assert a comment is (or is not) in the notes of the order.

```gherkin
Then I should see the order comment "Checked by the test suite"
Then I should not see the order comment "Something else"
And I should see the order comment "Customer called"
Then we should see the order comment "Packed"
Then should see the order comment "Waiting for stock"
```

Pattern: `/^(I |we )*should( not)* see the order comment "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/magento-step-definitions/then-i-should-see-the-order-comment

### When I invoice the order

Create the invoice, the shipment or the offline credit memo of the open order with the default values of its form, and wait for the success message ("The invoice has been created.", "The shipment has been created.", "You created the credit memo.").

```gherkin
When I invoice the order
When I ship the order
When I refund the order
And we invoice the order
When we ship the order
```

Pattern: `/^(I |we )*(invoice|ship|refund) the order$/`

Docs: https://webship.co/docs/webship-js/2.0.x/magento-step-definitions/when-i-invoice-the-order

### When I put the order on hold

Put the open order on hold, release it, or cancel it (the confirmation is accepted), and wait for the success message.

```gherkin
When I put the order on hold
When I release the order from hold
When I cancel the order
And we put the order on hold
When we cancel the order
```

Pattern: `/^(I |we )*(put the order on hold|release the order from hold|cancel the order)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/magento-step-definitions/when-i-put-the-order-on-hold

### When I open the customer "customer@example.com" in the admin panel

Open the edit page of a customer by email: the customers grid is searched and the row is opened.

```gherkin
When I open the customer "customer@example.com" in the admin panel
When I open the customer "shopper@example.com" in the admin panel
And I open the customer "customer@example.com" in the admin panel
When we open the customer "roni_cost@example.com" in the admin panel
When open the customer "customer@example.com" in the admin panel
```

Pattern: `/^(I |we )*open the customer "([^"]*)" in the admin panel$/`

Docs: https://webship.co/docs/webship-js/2.0.x/magento-step-definitions/when-i-open-the-customer-in-the-admin-panel

### When I go to the "general" configuration section

Open a section of Stores > Configuration by its code ("general", "web", "catalog", "customer", "sales", "checkout", "contact").

```gherkin
When I go to the "general" configuration section
When I go to the "contact" configuration section
And I go to the "catalog" configuration section
When we go to the "checkout" configuration section
Given I am on the "general" configuration section
```

Pattern: `/^(?:(?:I am |we are )+on|(?:I |we )*go to) the "([a-z_]+)" configuration section$/`

Docs: https://webship.co/docs/webship-js/2.0.x/magento-step-definitions/when-i-go-to-the-configuration-section

### When I set the "Store Name" configuration field of "Store Information" to "Test Store"

Set a field of the open configuration section, in a group, by its label: a text, or the option text of a select. The group is expanded when it is closed. Follow it with `I save the form`.

```gherkin
When I set the "Store Name" configuration field of "Store Information" to "Test Store"
When I set the "Store Phone Number" configuration field of "Store Information" to "555-0100"
And I set the "Store Name" configuration field of "Store Information" to ""
When we set the "Enable Contact Us" configuration field of "Contact Us" to "Yes"
When I set the "Store Hours of Operation" configuration field of "Store Information" to "9 to 5"
```

Pattern: `/^(I |we )*set the "([^"]*)" configuration field of "([^"]*)" to "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/magento-step-definitions/when-i-set-the-configuration-field-of-to

### Then the "Store Name" configuration field of "Store Information" should be "Test Store"

Assert the value of a field of the open configuration section.

```gherkin
Then the "Store Name" configuration field of "Store Information" should be "Test Store"
Then the "Store Name" configuration field of "Store Information" should be ""
And the "Store Phone Number" configuration field of "Store Information" should be "555-0100"
Then the "Enable Contact Us" configuration field of "Contact Us" should be "Yes"
Then the "Store Name" configuration field of "Store Information" should not be "Test Store"
```

Pattern: `/^the "([^"]*)" configuration field of "([^"]*)" should( not)* be "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/magento-step-definitions/then-the-configuration-field-of-should-be

### Then no cache type should be invalidated

Assert, on Cache Management, that no cache type is invalidated, or that some are (after a configuration change, before the cache is flushed).

```gherkin
Then no cache type should be invalidated
Then some cache types should be invalidated
And no cache type should be invalidated
And some cache types should be invalidated
Then no cache types should be invalidated
```

Pattern: `/^(no|some) cache types? should be invalidated$/`

Docs: https://webship.co/docs/webship-js/2.0.x/magento-step-definitions/then-no-cache-type-should-be-invalidated

### When I flush the cache

Flush the cache on Cache Management ("Flush Magento Cache") and wait for the success message. It is how a suite deals with invalidated cache types.

```gherkin
When I flush the cache
And I flush the cache
When we flush the cache
When flush the cache
And we flush the cache
```

Pattern: `/^(I |we )*flush the cache$/`

Docs: https://webship.co/docs/webship-js/2.0.x/magento-step-definitions/when-i-flush-the-cache

### Then every index should be ready

Assert, on Index Management, that every index is ready ("READY"), none asks for a reindex.

```gherkin
Then every index should be ready
And every index should be ready
Then every search index should be ready
And every search index should be ready
Then every index should be ready now
```

Pattern: `/^every (?:search )?index should be ready(?: now)?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/magento-step-definitions/then-every-index-should-be-ready

### When I rebuild the invalid indexes

Rebuild the invalid indexes. The admin panel can only read the state of the indexes and change their mode: it has no "reindex" button, and deleting or moving a category leaves "Category Products" and "Catalog Search" on "REINDEX REQUIRED" even with the indexers on "Update on Save". A suite deals with it through the command line: the step runs `reindexCommand` of cucumber.js (`worldParameters`) in `siteDir` and then expects every index to be ready on Index Management.

```gherkin
When I rebuild the invalid indexes
And I rebuild the invalid indexes
When we rebuild the invalid indexes
Given I rebuild the invalid indexes
And we rebuild the invalid indexes
```

Pattern: `/^(I |we )*rebuild the invalid indexes$/`

Docs: https://webship.co/docs/webship-js/2.0.x/magento-step-definitions/when-i-rebuild-the-invalid-indexes

### Given there is no product "TEST-SKU-1"

Make sure no record of a kind matches a text: a product (by SKU or name), a customer (by email), a page or a block (by title), a cart price rule (by name), a review (by its summary) or a newsletter subscriber (by email). What is found is deleted through the admin panel. It is the clean-up of what a scenario creates: use it before the scenario (a failed run may have left the record behind) and at its end. Needs a logged-in admin user.

```gherkin
Given there is no product "TEST-SKU-1"
Given there is no customer "new.customer@example.com"
And there is no page "Test Page"
Given there is no cart price rule "Test Rule"
And there is no review "Test review summary"
```

Pattern: `/^there is no (product|customer|page|block|cart price rule|review|newsletter subscriber) "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/magento-step-definitions/given-there-is-no-product

### Given there is no category "Test Category"

Make sure no category has a name: when the tree holds it, it is selected and deleted (with its sub-categories). The clean-up of a category a scenario creates. Needs a logged-in admin user.

```gherkin
Given there is no category "Test Category"
And there is no category "Test Category"
Given there is no category "Round Trip"
And there is no category "Old Stuff"
Given there is no category "Temporary"
```

Pattern: `/^there is no category "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/magento-step-definitions/given-there-is-no-category

### Then the confirmation should be closed

Assert the open confirmation dialog is gone and the page is the admin page it was opened from. Kept with the clean-up steps: a dismissed delete leaves the record in place.

```gherkin
Then the confirmation should be closed
And the confirmation should be closed
Then the confirmation dialog should be closed
And the confirmation dialog should be closed
Then the confirmation should be closed now
```

Pattern: `/^the confirmation(?: dialog)? should be closed(?: now)?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/magento-step-definitions/then-the-confirmation-should-be-closed

### Given I am logged in to the admin panel as "admin"

Log in to the admin panel as an account of the users registry in cucumber.js (`worldParameters.users`), by its handle. A session of the same user is reused; another user is logged out first. The step ends when the admin header shows the username: an account with a restricted role does not land on the Dashboard.

```gherkin
Given I am logged in to the admin panel as "admin"
Given I am logged in to the admin panel as "sales"
When I log in to the admin panel as "admin"
Given we are logged in to the admin panel as "admin"
When we log in to the admin panel as "sales"
```

Pattern: `/^(?:(?:I am |we are )+logged in|(?:I |we )*log in) to the admin panel as "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/magento-step-definitions/given-i-am-logged-in-to-the-admin-panel-as

### When I log in to the admin panel with the username "admin" and the password "wrong-password"

Submit the admin sign-in form with a username and a password, for the scenarios that check a refused sign-in. Nothing is asserted: follow it with a message or a session assertion.

```gherkin
When I log in to the admin panel with the username "admin" and the password "wrong-password"
When I log in to the admin panel with the username "nobody" and the password "Secret123456789!"
And I log in to the admin panel with the username "sales" and the password "wrong"
When we log in to the admin panel with the username "admin" and the password "wrong-password"
When log in to the admin panel with the username "admin" and the password ""
```

Pattern: `/^(I |we )*log in to the admin panel with the username "([^"]*)" and the password "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/magento-step-definitions/when-i-log-in-to-the-admin-panel-with-the-username-and-the-password

### When I log out of the admin panel

Log out of the admin panel through the account menu of the header.

```gherkin
When I log out of the admin panel
And I log out of the admin panel
When we log out of the admin panel
When log out of the admin panel
And we log out of the admin panel
```

Pattern: `/^(I |we )*log out of the admin panel$/`

Docs: https://webship.co/docs/webship-js/2.0.x/magento-step-definitions/when-i-log-out-of-the-admin-panel

### Given I am not logged in to the admin panel

Make sure nobody is logged in to the admin panel (logs out when somebody is).

```gherkin
Given I am not logged in to the admin panel
Given we are not logged in to the admin panel
And I am not logged in to the admin panel
Given am not logged in to the admin panel
And we are not logged in to the admin panel
```

Pattern: `/^(I |we )*(?:am|are) not logged in to the admin panel$/`

Docs: https://webship.co/docs/webship-js/2.0.x/magento-step-definitions/given-i-am-not-logged-in-to-the-admin-panel

### Then I should be logged in to the admin panel

Assert somebody is (or nobody is) logged in to the admin panel, optionally which account of the users registry.

```gherkin
Then I should be logged in to the admin panel
Then I should not be logged in to the admin panel
Then I should be logged in to the admin panel as "admin"
Then we should be logged in to the admin panel as "sales"
And I should not be logged in to the admin panel as "sales"
```

Pattern: `/^(I |we )*should( not)* be logged in to the admin panel(?: as "([^"]*)")?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/magento-step-definitions/then-i-should-be-logged-in-to-the-admin-panel

### When I go to the "products" admin page

Open an admin page by the name of its menu item ("products", "orders", "customers", "cart price rules", "pages", "cache management", …) or by its route ("sales/order"). A grid on the page starts without the filters the admin user left behind.

```gherkin
When I go to the "products" admin page
Given I am on the "orders" admin page
When I go to the "cart price rules" admin page
When we go to the "cache management" admin page
Given we are on the "sales/invoice" admin page
```

Pattern: `/^(?:(?:I am |we are )+on|(?:I |we )*go to) the "([^"]*)" admin page$/`

Docs: https://webship.co/docs/webship-js/2.0.x/magento-step-definitions/when-i-go-to-the-admin-page

### Then the admin page title should be "Products"

Assert the heading of the admin page (`h1.page-title`): "Products", "New Product", "#000000003".

```gherkin
Then the admin page title should be "Products"
Then the admin page title should be "New Product"
And the admin page title should be "Cache Management"
Then the admin page title should not be "Dashboard"
Then the admin page title should be "Customers"
```

Pattern: `/^the admin page title should( not)* be "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/magento-step-definitions/then-the-admin-page-title-should-be

### Then I should see the "Sales" admin menu

Assert a top-level entry (or, with a path "Sales > Orders", an item) is, or is not, in the admin menu. The menu holds only what the role of the user allows.

```gherkin
Then I should see the "Sales" admin menu
Then I should not see the "Catalog" admin menu
Then I should see the "Sales > Orders" admin menu
And I should not see the "Stores > Configuration" admin menu
Then we should see the "Catalog > Products" admin menu
```

Pattern: `/^(I |we )*should( not)* see the "([^"]*)" admin menu$/`

Docs: https://webship.co/docs/webship-js/2.0.x/magento-step-definitions/then-i-should-see-the-admin-menu

### When I open the "Catalog > Products" admin menu item

Open an item of the admin menu the way a person does: click the top-level entry, then the item of its panel ("Catalog > Products", "Marketing > Cart Price Rules"). "Dashboard" is a direct link.

```gherkin
When I open the "Catalog > Products" admin menu item
When I open the "Sales > Orders" admin menu item
And I open the "Customers > All Customers" admin menu item
When we open the "Content > Pages" admin menu item
When I open the "Dashboard" admin menu item
```

Pattern: `/^(I |we )*open the "([^"]*)" admin menu item$/`

Docs: https://webship.co/docs/webship-js/2.0.x/magento-step-definitions/when-i-open-the-admin-menu-item

### Then I should see the access denied page

Assert the admin panel shows (or does not show) its access denied page ("Sorry, you need permissions to view this content."), which it serves with the status 403 to a user whose role does not allow the page.

```gherkin
Then I should see the access denied page
Then I should not see the access denied page
And I should see the access denied page
Then we should see the access denied page
And we should not see the access denied page
```

Pattern: `/^(I |we )*should( not)* see the access denied page$/`

Docs: https://webship.co/docs/webship-js/2.0.x/magento-step-definitions/then-i-should-see-the-access-denied-page

### When I click the "Add New Page" page action

Click a button of the page's action bar (`.page-main-actions`: "Add New Page", "Hold", "Delete", "Flush Cache Storage") or of the bar above the category tree ("Add Subcategory") and wait for what follows.

```gherkin
When I click the "Add New Page" page action
When I click the "Hold" page action
And I click the "Add Subcategory" page action
When we click the "Flush Cache Storage" page action
When I click the "Back" page action
```

Pattern: `/^(I |we )*click the "([^"]*)" page action$/`

Docs: https://webship.co/docs/webship-js/2.0.x/magento-step-definitions/when-i-click-the-page-action

### When I search the grid for "Joust Duffle Bag"

Search the grid of the page by keyword (the "Search by keyword" box of a list such as products, orders, customers or pages).

```gherkin
When I search the grid for "Joust Duffle Bag"
When I search the grid for "24-MB01"
And I search the grid for "customer@example.com"
When we search the grid for "000000003"
When search the grid for "Home Page"
```

Pattern: `/^(I |we )*search the grid for "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/magento-step-definitions/when-i-search-the-grid-for

### When I filter the grid by "Name" with "Tank"

Filter the grid by one field: a field of the "Filters" panel by its label (a text or an option of a select), or, in an older grid, the filter under the column title.

```gherkin
When I filter the grid by "Name" with "Tank"
When I filter the grid by "Type" with "Configurable Product"
And I filter the grid by "Status" with "Enabled"
When we filter the grid by "Rule" with "20% OFF"
When I filter the grid by "SKU" with "24-MB01"
```

Pattern: `/^(I |we )*filter the grid by "([^"]*)" with "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/magento-step-definitions/when-i-filter-the-grid-by-with

### When I clear the grid filters

Remove every filter of the grid, the keyword included ("Clear all", or "Reset Filter" in an older grid).

```gherkin
When I clear the grid filters
And I clear the grid filters
When we clear the grid filters
When clear the grid filters
And we clear the grid filters
```

Pattern: `/^(I |we )*clear the grid filters$/`

Docs: https://webship.co/docs/webship-js/2.0.x/magento-step-definitions/when-i-clear-the-grid-filters

### Then the grid should show 19 records

Assert how many records the grid found ("19 records found" in its toolbar), over all its pages.

```gherkin
Then the grid should show 19 records
Then the grid should show 1 record
And the grid should show 0 records
Then the grid should show 2040 records
Then the grid should show 4 records
```

Pattern: `/^the grid should show (\d+) records?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/magento-step-definitions/then-the-grid-should-show-19-records

### Then the grid should have 20 rows

Assert how many rows the grid shows on the current page.

```gherkin
Then the grid should have 20 rows
Then the grid should have 1 row
And the grid should have 50 rows
Then the grid should have 0 rows
Then the grid should have 19 rows
```

Pattern: `/^the grid should have (\d+) rows?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/magento-step-definitions/then-the-grid-should-have-20-rows

### Then I should see the "Joust Duffle Bag" grid row

Assert a row with a text is (or is not) in the grid, on the current page.

```gherkin
Then I should see the "Joust Duffle Bag" grid row
Then I should not see the "MCP Round Bag" grid row
And I should see the "customer@example.com" grid row
Then we should see the "000000003" grid row
Then should not see the "Test Rule" grid row
```

Pattern: `/^(I |we )*should( not)* see the "([^"]*)" grid row$/`

Docs: https://webship.co/docs/webship-js/2.0.x/magento-step-definitions/then-i-should-see-the-grid-row

### Then the "Status" column of the "Joust Duffle Bag" grid row should be "Enabled"

Assert the value of a column in the row that contains a text.

```gherkin
Then the "Status" column of the "Joust Duffle Bag" grid row should be "Enabled"
Then the "Price" column of the "24-MB01" grid row should be "$34.00"
And the "Status" column of the "000000003" grid row should be "Pending"
Then the "Group" column of the "customer@example.com" grid row should be "General"
Then the "Status" column of the "Configuration" grid row should not be "INVALIDATED"
```

Pattern: `/^the "([^"]*)" column of the "([^"]*)" grid row should( not)* be "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/magento-step-definitions/then-the-column-of-the-grid-row-should-be

### When I sort the grid by "Name" ascending

Sort the grid by a column: one click sorts ascending, a click on the sorted column reverses it. The step clicks until the column has the direction asked for.

```gherkin
When I sort the grid by "Name" ascending
When I sort the grid by "Name" descending
And I sort the grid by "ID" ascending
When we sort the grid by "Price" descending
When sort the grid by "SKU" ascending
```

Pattern: `/^(I |we )*sort the grid by "([^"]*)" (ascending|descending)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/magento-step-definitions/when-i-sort-the-grid-by-ascending

### Then the grid should be sorted by "Name" ascending

Assert the values of a column on the current page are in order.

```gherkin
Then the grid should be sorted by "Name" ascending
Then the grid should be sorted by "Name" descending
And the grid should be sorted by "SKU" ascending
Then the grid should be sorted by "ID" descending
Then the grid should be sorted by "Price" ascending
```

Pattern: `/^the grid should be sorted by "([^"]*)" (ascending|descending)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/magento-step-definitions/then-the-grid-should-be-sorted-by-ascending

### When I go to the next page of the grid

Go to a page of the grid: the next one, the previous one or a page by its number.

```gherkin
When I go to the next page of the grid
When I go to the previous page of the grid
When I go to page 5 of the grid
And we go to page 2 of the grid
When we go to the next page of the grid
```

Pattern: `/^(I |we )*go to (?:the (next|previous) page|page (\d+)) of the grid$/`

Docs: https://webship.co/docs/webship-js/2.0.x/magento-step-definitions/when-i-go-to-the-next-page-of-the-grid

### Then the grid should be on page 2

Assert the page number the grid is on.

```gherkin
Then the grid should be on page 2
Then the grid should be on page 1
And the grid should be on page 5
Then the grid should be on page 4
Then the grid should be on page 3
```

Pattern: `/^the grid should be on page (\d+)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/magento-step-definitions/then-the-grid-should-be-on-page-2

### When I show 50 grid rows per page

Set how many rows the grid shows on a page (20, 30, 50, 100 or 200). The grid remembers it for the admin user: set it back at the end of a scenario.

```gherkin
When I show 50 grid rows per page
When I show 20 grid rows per page
And I show 100 grid rows per page
When we show 30 grid rows per page
When show 200 grid rows per page
```

Pattern: `/^(I |we )*show (\d+) grid rows per page$/`

Docs: https://webship.co/docs/webship-js/2.0.x/magento-step-definitions/when-i-show-50-grid-rows-per-page

### When I select the "Joust Duffle Bag" grid row

Tick the checkbox of the row (or rows) that contain a text, for a grid action.

```gherkin
When I select the "Joust Duffle Bag" grid row
When I select the "TEST-SKU-1" grid row
And I select the "customer@example.com" grid row
When we select the "000000003" grid row
When select the "Test review" grid row
```

Pattern: `/^(I |we )*select the "([^"]*)" grid row$/`

Docs: https://webship.co/docs/webship-js/2.0.x/magento-step-definitions/when-i-select-the-grid-row

### When I run the "Delete" grid action

Run an action of the grid's "Actions" control on the selected rows ("Delete", "Change status > Disable", "Cancel", "Hold"). An action that asks for a confirmation opens a dialog: follow it with `I confirm the action`.

```gherkin
When I run the "Delete" grid action
When I run the "Change status > Disable" grid action
And I run the "Change status > Enable" grid action
When we run the "Hold" grid action
When I run the "Unsubscribe" grid action
```

Pattern: `/^(I |we )*run the "([^"]*)" grid action$/`

Docs: https://webship.co/docs/webship-js/2.0.x/magento-step-definitions/when-i-run-the-grid-action

### When I open the "Joust Duffle Bag" grid row

Open the grid row that contains a text: its "Edit" or "View" link, the "Edit" entry of its "Select" menu, or the row itself in an older grid.

```gherkin
When I open the "Joust Duffle Bag" grid row
When I open the "000000003" grid row
And I open the "customer@example.com" grid row
When we open the "Home Page" grid row
When I open the "Test Rule" grid row
```

Pattern: `/^(I |we )*open the "([^"]*)" grid row$/`

Docs: https://webship.co/docs/webship-js/2.0.x/magento-step-definitions/when-i-open-the-grid-row

### When I set the "Product Name" form field to "Test Bag"

Fill a field of an admin form, found by its label: a text field, a text area, or a select (the value is the option text; several options of a multi-select are separated by commas). The value is read back, so a field the form did not take fails here and not at Save.

```gherkin
When I set the "Product Name" form field to "Test Bag"
When I set the "SKU" form field to "TEST-SKU-1"
And I set the "Visibility" form field to "Catalog"
When we set the "Customer Groups" form field to "NOT LOGGED IN, General"
When I set the "Price" form field to "12.50"
```

Pattern: `/^(I |we )*set the "([^"]*)" form field to "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/magento-step-definitions/when-i-set-the-form-field-to

### When I turn the "Enable Product" form switch off

Turn a switch of an admin form on or off ("Enable Product", "Enable Page", "Active").

```gherkin
When I turn the "Enable Product" form switch off
When I turn the "Enable Product" form switch on
And I turn the "Enable Page" form switch off
When we turn the "Active" form switch on
When I turn the "Include in Menu" form switch off
```

Pattern: `/^(I |we )*turn the "([^"]*)" form switch (on|off)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/magento-step-definitions/when-i-turn-the-form-switch-off

### Then the "SKU" form field should be "TEST-SKU-1"

Assert the value of a field of an admin form: the text of a text field, the selected option of a select, "on" or "off" for a switch.

```gherkin
Then the "SKU" form field should be "TEST-SKU-1"
Then the "Visibility" form field should be "Catalog, Search"
And the "Enable Product" form field should be "on"
Then the "Price" form field should not be "0.00"
Then the "First Name" form field should be "Casey"
```

Pattern: `/^the "([^"]*)" form field should( not)* be "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/magento-step-definitions/then-the-form-field-should-be

### When I choose "Bags" in the "Categories" form field

Choose an entry in a searchable tree field of an admin form (the "Categories" field of a product): open it, type the name, tick the entry, press Done.

```gherkin
When I choose "Bags" in the "Categories" form field
When I choose "Gear" in the "Categories" form field
And I choose "Watches" in the "Categories" form field
When we choose "Tops" in the "Categories" form field
When choose "Sale" in the "Categories" form field
```

Pattern: `/^(I |we )*choose "([^"]*)" in the "([^"]*)" form field$/`

Docs: https://webship.co/docs/webship-js/2.0.x/magento-step-definitions/when-i-choose-in-the-form-field

### When I open the "Images And Videos" form section

Open (or close) a collapsible section of an admin form by its title ("Content", "Images And Videos", "Search Engine Optimization", "Actions").

```gherkin
When I open the "Images And Videos" form section
When I open the "Search Engine Optimization" form section
And I open the "Actions" form section
When we open the "Content" form section
When I close the "Content" form section
```

Pattern: `/^(I |we )*(open|close) the "([^"]*)" form section$/`

Docs: https://webship.co/docs/webship-js/2.0.x/magento-step-definitions/when-i-open-the-form-section

### When I open the "Invoices" admin tab

Open a tab of an admin page by its name: the tabs of an order ("Invoices", "Shipments", "Credit Memos") or of a customer ("Account Information", "Addresses", "Orders").

```gherkin
When I open the "Invoices" admin tab
When I open the "Addresses" admin tab
And I open the "Account Information" admin tab
When we open the "Shipments" admin tab
When I open the "Credit Memos" admin tab
```

Pattern: `/^(I |we )*open the "([^"]*)" admin tab$/`

Docs: https://webship.co/docs/webship-js/2.0.x/magento-step-definitions/when-i-open-the-admin-tab

### Then I should see the form error "This is a required field." for the "Product Name" field

Assert a field of an admin form shows (or does not show) a validation error ("This is a required field.").

```gherkin
Then I should see the form error "This is a required field." for the "Product Name" field
Then I should see the form error "This is a required field." for the "SKU" field
And I should not see the form error "This is a required field." for the "Price" field
Then we should see the form error "This is a required field." for the "Rule Name" field
Then I should see the form error "This is a required field." for the "Page Title" field
```

Pattern: `/^(I |we )*should( not)* see the form error "([^"]*)" for the "([^"]*)" field$/`

Docs: https://webship.co/docs/webship-js/2.0.x/magento-step-definitions/then-i-should-see-the-form-error-for-the-field

### When I save the form

Save the admin form with its main Save button ("Save", "Save Customer", "Save Config", "Save Review") and wait for the result. Follow it with a message or a form error assertion.

```gherkin
When I save the form
And I save the form
When we save the form
When save the form
And we save the form
```

Pattern: `/^(I |we )*save the form$/`

Docs: https://webship.co/docs/webship-js/2.0.x/magento-step-definitions/when-i-save-the-form

### Given I am logged in as the customer "customer"

Log in to the store as a customer of the users registry in cucumber.js (`worldParameters.users`, an entry with an `email`), by its handle. A session of another customer is ended first.

```gherkin
Given I am logged in as the customer "customer"
Given I am logged in as the customer "shopper"
When I log in as the customer "customer"
Given we are logged in as the customer "customer"
When we log in as the customer "shopper"
```

Pattern: `/^(?:(?:I am |we are )+logged in|(?:I |we )*log in) as the customer "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/magento-step-definitions/given-i-am-logged-in-as-the-customer

### When I log in to the store with the email "customer@example.com" and the password "wrong"

Submit the sign-in form of the store with an email and a password, for the scenarios that check a refused sign-in. Nothing is asserted.

```gherkin
When I log in to the store with the email "customer@example.com" and the password "wrong"
When I log in to the store with the email "nobody@example.com" and the password "Secret123456789!"
And I log in to the store with the email "customer@example.com" and the password ""
When we log in to the store with the email "shopper@example.com" and the password "wrong"
When log in to the store with the email "customer@example.com" and the password "wrong-password"
```

Pattern: `/^(I |we )*log in to the store with the email "([^"]*)" and the password "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/magento-step-definitions/when-i-log-in-to-the-store-with-the-email-and-the-password

### When I log out of the store

Log out of the store through the customer menu of the header. The store shows "You are signed out" and goes to the home page by itself five seconds later: the step waits for that redirect, so the next step is not interrupted by it.

```gherkin
When I log out of the store
And I log out of the store
When we log out of the store
When log out of the store
And we log out of the store
```

Pattern: `/^(I |we )*log out of the store$/`

Docs: https://webship.co/docs/webship-js/2.0.x/magento-step-definitions/when-i-log-out-of-the-store

### Then I should be logged in to the store

Assert a customer is (or is not) logged in to the store, optionally by the name the header greets ("Welcome, Casey Customer!").

```gherkin
Then I should be logged in to the store
Then I should not be logged in to the store
Then I should be logged in to the store as "Casey Customer"
Then we should be logged in to the store as "Sam Shopper"
And I should not be logged in to the store
```

Pattern: `/^(I |we )*should( not)* be logged in to the store(?: as "([^"]*)")?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/magento-step-definitions/then-i-should-be-logged-in-to-the-store

### When I open the "Gear > Bags" store menu item

Open an entry of the top menu of the store. A sub-entry is written as a path ("Gear > Bags"): the parent is hovered, the panel opens, the entry is clicked.

```gherkin
When I open the "Gear > Bags" store menu item
When I open the "Sale" store menu item
And I open the "Women > Tops" store menu item
When we open the "Gear > Watches" store menu item
When I open the "What's New" store menu item
```

Pattern: `/^(I |we )*open the "([^"]*)" store menu item$/`

Docs: https://webship.co/docs/webship-js/2.0.x/magento-step-definitions/when-i-open-the-store-menu-item

### Then the breadcrumbs should be "Home > Gear > Bags"

Assert the breadcrumbs of the page, written as a path ("Home > Gear > Bags").

```gherkin
Then the breadcrumbs should be "Home > Gear > Bags"
Then the breadcrumbs should be "Home > Joust Duffle Bag"
And the breadcrumbs should be "Home > Gear"
Then the breadcrumbs should be "Home > Search results for: 'yoga'"
Then the breadcrumbs should be "Home > About us"
```

Pattern: `/^the breadcrumbs should be "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/magento-step-definitions/then-the-breadcrumbs-should-be

### Then the product list should have 15 products

Assert how many products the list found, over all its pages (the "Items 1-12 of 15" or "6 Items" of the toolbar).

```gherkin
Then the product list should have 15 products
Then the product list should have 6 products
And the product list should have 1 product
Then the product list should have 30 products
Then the product list should have 9 products
```

Pattern: `/^the product list should have (\d+) products?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/magento-step-definitions/then-the-product-list-should-have-15-products

### Then I should see the product "Joust Duffle Bag" in the product list

Assert a product is (or is not) on the current page of the product list, by its name.

```gherkin
Then I should see the product "Joust Duffle Bag" in the product list
Then I should not see the product "Test Bag" in the product list
And I should see the product "Push It Messenger Bag" in the product list
Then we should see the product "Cronus Yoga Pant" in the product list
Then should not see the product "Hidden Product" in the product list
```

Pattern: `/^(I |we )*should( not)* see the product "([^"]*)" in the product list$/`

Docs: https://webship.co/docs/webship-js/2.0.x/magento-step-definitions/then-i-should-see-the-product-in-the-product-list

### When I open the product "Joust Duffle Bag" from the product list

Open a product from the product list by its name.

```gherkin
When I open the product "Joust Duffle Bag" from the product list
When I open the product "Radiant Tee" from the product list
And I open the product "Aim Analog Watch" from the product list
When we open the product "Push It Messenger Bag" from the product list
When open the product "Cronus Yoga Pant" from the product list
```

Pattern: `/^(I |we )*open the product "([^"]*)" from the product list$/`

Docs: https://webship.co/docs/webship-js/2.0.x/magento-step-definitions/when-i-open-the-product-from-the-product-list

### When I sort the product list by "Price"

Sort the product list by one of the choices of its "Sort By" select ("Position", "Product Name", "Price"). The page reloads with the new order.

```gherkin
When I sort the product list by "Price"
When I sort the product list by "Product Name"
And I sort the product list by "Position"
When we sort the product list by "Price"
When sort the product list by "Product Name"
```

Pattern: `/^(I |we )*sort the product list by "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/magento-step-definitions/when-i-sort-the-product-list-by

### When I set the product list direction to descending

Set the direction of the product list order.

```gherkin
When I set the product list direction to descending
When I set the product list direction to ascending
And I set the product list direction to descending
When we set the product list direction to ascending
When set the product list direction to descending
```

Pattern: `/^(I |we )*set the product list direction to (ascending|descending)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/magento-step-definitions/when-i-set-the-product-list-direction-to-descending

### Then the product list should be ordered by price ascending

Assert the products on the current page of the list are ordered by price or by name.

```gherkin
Then the product list should be ordered by price ascending
Then the product list should be ordered by price descending
And the product list should be ordered by name ascending
Then the product list should be ordered by name descending
Then the product list should be ordered by price ascending
```

Pattern: `/^the product list should be ordered by (price|name) (ascending|descending)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/magento-step-definitions/then-the-product-list-should-be-ordered-by-price-ascending

### When I view the product list as a list

Show the product list as a list or as a grid.

```gherkin
When I view the product list as a list
When I view the product list as a grid
And I view the product list as a list
When we view the product list as a grid
When view the product list as a list
```

Pattern: `/^(I |we )*view the product list as a (list|grid)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/magento-step-definitions/when-i-view-the-product-list-as-a-list

### Then the product list should be shown as a list

Assert the product list is shown as a list or as a grid.

```gherkin
Then the product list should be shown as a list
Then the product list should be shown as a grid
And the product list should be shown as a list
And the product list should be shown as a grid
Then the product list should be shown as a list
```

Pattern: `/^the product list should be shown as a (list|grid)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/magento-step-definitions/then-the-product-list-should-be-shown-as-a-list

### When I go to the next page of the product list

Go to a page of the product list: the next one, the previous one or a page by its number.

```gherkin
When I go to the next page of the product list
When I go to the previous page of the product list
When I go to page 2 of the product list
And we go to page 3 of the product list
When we go to the next page of the product list
```

Pattern: `/^(I |we )*go to (?:the (next|previous) page|page (\d+)) of the product list$/`

Docs: https://webship.co/docs/webship-js/2.0.x/magento-step-definitions/when-i-go-to-the-next-page-of-the-product-list

### Then the product list should be on page 2

Assert the page number the product list is on.

```gherkin
Then the product list should be on page 2
Then the product list should be on page 1
And the product list should be on page 3
Then the product list should be on page 4
Then the product list should be on page 5
```

Pattern: `/^the product list should be on page (\d+)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/magento-step-definitions/then-the-product-list-should-be-on-page-2

### When I filter the product list by "Activity" with "Yoga"

Filter the product list with the layered navigation ("Shopping Options"): the filter is expanded and the option is followed.

```gherkin
When I filter the product list by "Activity" with "Yoga"
When I filter the product list by "Style" with "Backpack"
And I filter the product list by "Material" with "Nylon"
When we filter the product list by "Color" with "Blue"
When filter the product list by "Activity" with "Gym"
```

Pattern: `/^(I |we )*filter the product list by "([^"]*)" with "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/magento-step-definitions/when-i-filter-the-product-list-by-with

### Then the product list should be filtered by "Activity" with "Yoga"

Assert the product list is (or is not) filtered by a filter with a value (the "Now Shopping by" list).

```gherkin
Then the product list should be filtered by "Activity" with "Yoga"
Then the product list should not be filtered by "Activity" with "Yoga"
And the product list should be filtered by "Style" with "Backpack"
Then the product list should be filtered by "Color" with "Blue"
Then the product list should not be filtered by "Material" with "Nylon"
```

Pattern: `/^the product list should( not)* be filtered by "([^"]*)" with "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/magento-step-definitions/then-the-product-list-should-be-filtered-by-with

### When I clear the product list filters

Remove every filter of the layered navigation ("Clear All").

```gherkin
When I clear the product list filters
And I clear the product list filters
When we clear the product list filters
When clear the product list filters
And we clear the product list filters
```

Pattern: `/^(I |we )*clear the product list filters$/`

Docs: https://webship.co/docs/webship-js/2.0.x/magento-step-definitions/when-i-clear-the-product-list-filters

### When I search the store for "yoga"

Search the store with the search box of the header and wait for the result page.

```gherkin
When I search the store for "yoga"
When I search the store for "bag"
And I search the store for "Joust Duffle Bag"
When we search the store for "24-MB01"
When search the store for "zzzqqqxxx"
```

Pattern: `/^(I |we )*search the store for "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/magento-step-definitions/when-i-search-the-store-for

### When I type "yog" in the store search

Type a text in the search box of the header the way a person does, key by key, without submitting: the store answers with suggestions.

```gherkin
When I type "yog" in the store search
When I type "bag" in the store search
And I type "tee" in the store search
When we type "yoga" in the store search
When type "wat" in the store search
```

Pattern: `/^(I |we )*type "([^"]*)" in the store search$/`

Docs: https://webship.co/docs/webship-js/2.0.x/magento-step-definitions/when-i-type-in-the-store-search

### Then I should see the search suggestion "yoga"

Assert the search box shows (or does not show) a suggestion. Suggestions are the terms earlier searches used.

```gherkin
Then I should see the search suggestion "yoga"
Then I should not see the search suggestion "zzz"
And I should see the search suggestion "bag"
Then we should see the search suggestion "tee"
Then should not see the search suggestion "nothing"
```

Pattern: `/^(I |we )*should( not)* see the search suggestion "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/magento-step-definitions/then-i-should-see-the-search-suggestion

### When I choose the "Size" option "M"

Choose a value of an option of a configurable product by clicking its swatch ("Size" "M", "Color" "Blue").

```gherkin
When I choose the "Size" option "M"
When I choose the "Color" option "Blue"
And I choose the "Size" option "XL"
When we choose the "Color" option "Orange"
When choose the "Size" option "S"
```

Pattern: `/^(I |we )*choose the "([^"]*)" option "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/magento-step-definitions/when-i-choose-the-option

### Then the "Size" option should be "M"

Assert a value of an option is (or is not) the selected one.

```gherkin
Then the "Size" option should be "M"
Then the "Color" option should be "Blue"
And the "Size" option should not be "XL"
Then the "Color" option should be "Orange"
Then the "Size" option should be "S"
```

Pattern: `/^the "([^"]*)" option should( not)* be "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/magento-step-definitions/then-the-option-should-be

### When I set the product quantity to 2

Set the quantity of the product page.

```gherkin
When I set the product quantity to 2
When I set the product quantity to 1
And I set the product quantity to 3
When we set the product quantity to 10
When set the product quantity to 5
```

Pattern: `/^(I |we )*set the product quantity to (\d+)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/magento-step-definitions/when-i-set-the-product-quantity-to-2

### When I add the product to the cart

Press "Add to Cart" on a product page and wait until the store has answered: the button goes "Adding…", "Added" and back, and the mini cart reloads. A refused add (a required option not chosen) ends the step as well: follow it with a message or a field error assertion.

```gherkin
When I add the product to the cart
And I add the product to the cart
When we add the product to the cart
When add the product to the cart
And we add the product to the cart
```

Pattern: `/^(I |we )*add the product to the cart$/`

Docs: https://webship.co/docs/webship-js/2.0.x/magento-step-definitions/when-i-add-the-product-to-the-cart

### Then the product price should be "$34.00"

Assert the price the product page shows.

```gherkin
Then the product price should be "$34.00"
Then the product price should be "$22.00"
And the product price should be "$12.50"
Then the product price should be "$45.00"
Then the product price should be "$59.00"
```

Pattern: `/^the product price should be "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/magento-step-definitions/then-the-product-price-should-be

### When I open the "Reviews" product tab

Open a tab of the product page by its name ("Details", "More Information", "Reviews"; the review counter after the name is not part of it). The reviews are fetched when their tab is opened for the first time: the step waits for them.

```gherkin
When I open the "Reviews" product tab
When I open the "Details" product tab
And I open the "More Information" product tab
When we open the "Reviews" product tab
When open the "Details" product tab
```

Pattern: `/^(I |we )*open the "([^"]*)" product tab$/`

Docs: https://webship.co/docs/webship-js/2.0.x/magento-step-definitions/when-i-open-the-product-tab

### Then the mini cart should show 1 item

Assert the number the mini cart of the header shows, or that it is empty.

```gherkin
Then the mini cart should show 1 item
Then the mini cart should show 2 items
And the mini cart should show 0 items
Then the mini cart should show 3 items
Then the mini cart should show 5 items
```

Pattern: `/^the mini cart should show (\d+) items?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/magento-step-definitions/then-the-mini-cart-should-show-1-item

### When I open the mini cart

Open the mini cart of the header.

```gherkin
When I open the mini cart
And I open the mini cart
When we open the mini cart
When open the mini cart
And we open the mini cart
```

Pattern: `/^(I |we )*open the mini cart$/`

Docs: https://webship.co/docs/webship-js/2.0.x/magento-step-definitions/when-i-open-the-mini-cart

### Then the mini cart should contain "Joust Duffle Bag"

Assert the open mini cart holds (or does not hold) a product.

```gherkin
Then the mini cart should contain "Joust Duffle Bag"
Then the mini cart should not contain "Radiant Tee"
And the mini cart should contain "Aim Analog Watch"
Then the mini cart should contain "Radiant Tee"
Then the mini cart should not contain "Test Bag"
```

Pattern: `/^the mini cart should( not)* contain "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/magento-step-definitions/then-the-mini-cart-should-contain

### When I go to the cart

Open the cart page or the checkout.

```gherkin
When I go to the cart
When I go to the checkout
Given I am on the cart
Given we are on the checkout
And we go to the cart
```

Pattern: `/^(?:(?:I am |we are )+on|(?:I |we )*go to) the (cart|checkout)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/magento-step-definitions/when-i-go-to-the-cart

### Given my cart is empty

Empty the cart of the session: every line is removed. For a logged-in customer, whose cart is kept between visits, it is the clean start of a scenario.

```gherkin
Given my cart is empty
And my cart is empty
Given our cart is empty
And our cart is empty
Given my cart is empty now
```

Pattern: `/^(?:my|our) cart is empty(?: now)?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/magento-step-definitions/given-my-cart-is-empty

### Then the cart should contain "Joust Duffle Bag"

Assert the cart page holds (or does not hold) a product.

```gherkin
Then the cart should contain "Joust Duffle Bag"
Then the cart should not contain "Radiant Tee"
And the cart should contain "Aim Analog Watch"
Then the cart should contain "Radiant Tee"
Then the cart should not contain "Test Bag"
```

Pattern: `/^the cart should( not)* contain "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/magento-step-definitions/then-the-cart-should-contain

### When I change the cart quantity of "Joust Duffle Bag" to 3

Change the quantity of a line of the cart and press "Update Shopping Cart".

```gherkin
When I change the cart quantity of "Joust Duffle Bag" to 3
When I change the cart quantity of "Radiant Tee" to 1
And I change the cart quantity of "Aim Analog Watch" to 2
When we change the cart quantity of "Joust Duffle Bag" to 5
When change the cart quantity of "Radiant Tee" to 4
```

Pattern: `/^(I |we )*change the cart quantity of "([^"]*)" to (\d+)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/magento-step-definitions/when-i-change-the-cart-quantity-of-to-3

### Then the cart quantity of "Joust Duffle Bag" should be 3

Assert the quantity of a line of the cart.

```gherkin
Then the cart quantity of "Joust Duffle Bag" should be 3
Then the cart quantity of "Radiant Tee" should be 1
And the cart quantity of "Aim Analog Watch" should be 2
Then the cart quantity of "Joust Duffle Bag" should be 5
Then the cart quantity of "Radiant Tee" should be 4
```

Pattern: `/^the cart quantity of "([^"]*)" should be (\d+)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/magento-step-definitions/then-the-cart-quantity-of-should-be-3

### When I remove "Joust Duffle Bag" from the cart

Remove a line from the cart ("Remove item").

```gherkin
When I remove "Joust Duffle Bag" from the cart
When I remove "Radiant Tee" from the cart
And I remove "Aim Analog Watch" from the cart
When we remove "Joust Duffle Bag" from the cart
When remove "Radiant Tee" from the cart
```

Pattern: `/^(I |we )*remove "([^"]*)" from the cart$/`

Docs: https://webship.co/docs/webship-js/2.0.x/magento-step-definitions/when-i-remove-from-the-cart

### Then the cart subtotal should be "$34.00"

Assert a total of the cart page: "subtotal", "shipping", "discount", "tax" or "order total".

```gherkin
Then the cart subtotal should be "$34.00"
Then the cart order total should be "$39.00"
And the cart shipping should be "$5.00"
Then the cart discount should be "-$3.40"
Then the cart order total should be "$30.60"
```

Pattern: `/^the cart (subtotal|shipping|discount|tax|order total) should be "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/magento-step-definitions/then-the-cart-subtotal-should-be

### When I apply the coupon "TEST10"

Apply a discount code on the cart page ("Apply Discount Code"). Follow it with a message assertion: a code that does not apply answers with an error.

```gherkin
When I apply the coupon "TEST10"
When I apply the coupon "NOPE"
And I apply the coupon "H20"
When we apply the coupon "SAVE5"
When apply the coupon "TEST10"
```

Pattern: `/^(I |we )*apply the coupon "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/magento-step-definitions/when-i-apply-the-coupon

### When I cancel the coupon

Cancel the coupon of the cart ("Cancel Coupon").

```gherkin
When I cancel the coupon
And I cancel the coupon
When we cancel the coupon
When cancel the coupon
And we cancel the coupon
```

Pattern: `/^(I |we )*cancel the coupon$/`

Docs: https://webship.co/docs/webship-js/2.0.x/magento-step-definitions/when-i-cancel-the-coupon

### When I estimate shipping to "United States", "Texas", "78701"

Fill the shipping estimate of the cart page ("Estimate Shipping and Tax") with a country, a state or province and a postal code, and wait for the shipping methods.

```gherkin
When I estimate shipping to "United States", "Texas", "78701"
When I estimate shipping to "United States", "California", "94105"
And I estimate shipping to "United States", "New York", "10001"
When we estimate shipping to "United States", "Texas", "75001"
When estimate shipping to "United States", "Florida", "33101"
```

Pattern: `/^(I |we )*estimate shipping to "([^"]*)", "([^"]*)", "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/magento-step-definitions/when-i-estimate-shipping-to

### When I choose the "Flat Rate" shipping method

Choose a shipping method: by its carrier title in the estimate of the cart page or in the shipping step of the checkout ("Flat Rate", "Free Shipping", "Best Way").

```gherkin
When I choose the "Flat Rate" shipping method
When I choose the "Free Shipping" shipping method
And I choose the "Best Way" shipping method
When we choose the "Flat Rate" shipping method
When choose the "Free Shipping" shipping method
```

Pattern: `/^(I |we )*choose the "([^"]*)" shipping method$/`

Docs: https://webship.co/docs/webship-js/2.0.x/magento-step-definitions/when-i-choose-the-shipping-method

### When I fill in the checkout email with "guest@example.com"

Fill the email of a guest in the shipping step of the checkout and wait until the store has checked whether an account uses it.

```gherkin
When I fill in the checkout email with "guest@example.com"
When I fill in the checkout email with "gail.guest@example.com"
And I fill in the checkout email with "buyer@example.com"
When we fill in the checkout email with "guest@example.com"
When fill in the checkout email with "someone@example.com"
```

Pattern: `/^(I |we )*fill in the checkout email with "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/magento-step-definitions/when-i-fill-in-the-checkout-email-with

### When I fill in the shipping address:

Fill the shipping address of the checkout from a table of label and value. The labels are those of the form: First Name, Last Name, Company, Street Address, Country, State/Province, City, Zip/Postal Code, Phone Number. The shipping methods reload when the address changes: the step waits for them.

```gherkin
When I fill in the shipping address:
And I fill in the shipping address:
When we fill in the shipping address:
When fill in the shipping address:
And we fill in the shipping address:
```

Pattern: `/^(I |we )*fill in the shipping address:$/`

Docs: https://webship.co/docs/webship-js/2.0.x/magento-step-definitions/when-i-fill-in-the-shipping-address

### When I continue to the payment step

Press "Next" in the shipping step of the checkout and wait for the payment step. When the form refuses (a required field is empty) the step ends on the shipping step: follow it with a field error assertion.

```gherkin
When I continue to the payment step
And I continue to the payment step
When we continue to the payment step
When continue to the payment step
And we continue to the payment step
```

Pattern: `/^(I |we )*continue to the payment step$/`

Docs: https://webship.co/docs/webship-js/2.0.x/magento-step-definitions/when-i-continue-to-the-payment-step

### Then the checkout should be on the shipping step

Assert the step the checkout is on.

```gherkin
Then the checkout should be on the shipping step
Then the checkout should be on the payment step
And the checkout should be on the payment step
And the checkout should be on the shipping step
Then the checkout should be on the payment step
```

Pattern: `/^the checkout should be on the (shipping|payment) step$/`

Docs: https://webship.co/docs/webship-js/2.0.x/magento-step-definitions/then-the-checkout-should-be-on-the-shipping-step

### When I choose the "Check / Money order" payment method

Choose a payment method of the payment step by its title ("Check / Money order").

```gherkin
When I choose the "Check / Money order" payment method
And I choose the "Check / Money order" payment method
When we choose the "Check / Money order" payment method
When I choose the "Cash On Delivery" payment method
When I choose the "Bank Transfer Payment" payment method
```

Pattern: `/^(I |we )*choose the "([^"]*)" payment method$/`

Docs: https://webship.co/docs/webship-js/2.0.x/magento-step-definitions/when-i-choose-the-payment-method

### When I place the order

Press "Place Order" in the payment step and wait for the success page. The order number of that page is remembered for the rest of the scenario as "the last placed order".

```gherkin
When I place the order
And I place the order
When we place the order
When place the order
And we place the order
```

Pattern: `/^(I |we )*place the order$/`

Docs: https://webship.co/docs/webship-js/2.0.x/magento-step-definitions/when-i-place-the-order

### Then I should see the order confirmation

Assert the page is the order confirmation ("Thank you for your purchase!") with an order number.

```gherkin
Then I should see the order confirmation
And I should see the order confirmation
Then we should see the order confirmation
Then should see the order confirmation
And we should see the order confirmation
```

Pattern: `/^(I |we )*should see the order confirmation$/`

Docs: https://webship.co/docs/webship-js/2.0.x/magento-step-definitions/then-i-should-see-the-order-confirmation

### When I go to my "orders" account page

Open a page of the customer account by its name: "account", "orders", "wish list", "address book", "account information", "product reviews", "newsletter subscriptions". A guest is sent to the sign-in page by the store.

```gherkin
When I go to my "orders" account page
When I go to my "address book" account page
And I go to my "wish list" account page
When we go to our "account" account page
Given I am on my "newsletter subscriptions" account page
```

Pattern: `/^(?:(?:I am |we are )+on|(?:I |we )*go to) (?:my|our) "([^"]*)" account page$/`

Docs: https://webship.co/docs/webship-js/2.0.x/magento-step-definitions/when-i-go-to-my-account-page

### Then my order history should list the last placed order

Assert the order history of the customer lists (or does not list) the last placed order, optionally with a status.

```gherkin
Then my order history should list the last placed order
Then my order history should list the last placed order as "Pending"
And my order history should not list the last placed order
Then our order history should list the last placed order as "Complete"
Then my order history should list the last placed order as "Canceled"
```

Pattern: `/^(?:my|our) order history should( not)* list the last placed order(?: as "([^"]*)")?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/magento-step-definitions/then-my-order-history-should-list-the-last-placed-order

### When I add the address:

Add an address to the address book of the logged-in customer from a table of label and value (First Name, Last Name, Company, Phone Number, Street Address, Country, State/Province, City, Zip/Postal Code; the names are prefilled). The step ends on the address book: follow it with a message assertion.

```gherkin
When I add the address:
And I add the address:
When we add the address:
When add the address:
And we add the address:
```

Pattern: `/^(I |we )*add the address:$/`

Docs: https://webship.co/docs/webship-js/2.0.x/magento-step-definitions/when-i-add-the-address

### Then my address book should contain "9 Test Road"

Assert the address book of the customer holds (or does not hold) an address with a text (a street, a city).

```gherkin
Then my address book should contain "9 Test Road"
Then my address book should not contain "9 Test Road"
And my address book should contain "100 Main Street"
Then our address book should contain "Dallas"
Then my address book should not contain "Nowhere"
```

Pattern: `/^(?:my|our) address book should( not)* contain "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/magento-step-definitions/then-my-address-book-should-contain

### When I delete the address "9 Test Road"

Delete an additional address of the address book by a text of it (its street) and accept the confirmation.

```gherkin
When I delete the address "9 Test Road"
And I delete the address "9 Test Road"
When we delete the address "12 Side Street"
When delete the address "9 Test Road"
And we delete the address "Dallas"
```

Pattern: `/^(I |we )*delete the address "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/magento-step-definitions/when-i-delete-the-address

### Given my address book has no address "9 Test Road"

Make sure the address book of the logged-in customer has no additional address with a text: every match is deleted. The clean-up of an address a scenario adds.

```gherkin
Given my address book has no address "9 Test Road"
And my address book has no address "9 Test Road"
Given our address book has no address "12 Side Street"
And my address book has no address "Dallas"
Given my address book has no address "Temporary"
```

Pattern: `/^(?:my|our) address book has no address "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/magento-step-definitions/given-my-address-book-has-no-address

### When I add the product to my wish list

Press "Add to Wish List" or "Add to Compare" on a product page and wait for the store to answer. The wish list needs a logged-in customer and ends on the wish list page; the comparison list stays on the product page.

```gherkin
When I add the product to my wish list
When I add the product to the comparison list
And I add the product to my wish list
When we add the product to our wish list
And we add the product to the comparison list
```

Pattern: `/^(I |we )*add the product to (?:(?:my|our) (wish) list|the comparison list)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/magento-step-definitions/when-i-add-the-product-to-my-wish-list

### Then my wish list should contain "Joust Duffle Bag"

Assert the wish list of the customer holds (or does not hold) a product.

```gherkin
Then my wish list should contain "Joust Duffle Bag"
Then my wish list should not contain "Joust Duffle Bag"
And my wish list should contain "Radiant Tee"
Then our wish list should contain "Aim Analog Watch"
Then my wish list should not contain "Test Bag"
```

Pattern: `/^(?:my|our) wish list should( not)* contain "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/magento-step-definitions/then-my-wish-list-should-contain

### When I remove "Joust Duffle Bag" from my wish list

Remove a product from the wish list. Its "Remove item" link shows only while the pointer is over the product: the step hovers it first, as a person does. It does nothing when the product is not in the list, so it can open a scenario as a clean-up.

```gherkin
When I remove "Joust Duffle Bag" from my wish list
And I remove "Radiant Tee" from my wish list
When we remove "Aim Analog Watch" from our wish list
Given I remove "Joust Duffle Bag" from my wish list
When remove "Radiant Tee" from my wish list
```

Pattern: `/^(I |we )*remove "([^"]*)" from (?:my|our) wish list$/`

Docs: https://webship.co/docs/webship-js/2.0.x/magento-step-definitions/when-i-remove-from-my-wish-list

### Then the comparison list should contain "Joust Duffle Bag"

Assert the comparison list holds (or does not hold) a product.

```gherkin
Then the comparison list should contain "Joust Duffle Bag"
Then the comparison list should not contain "Joust Duffle Bag"
And the comparison list should contain "Radiant Tee"
Then the comparison list should contain "Aim Analog Watch"
Then the comparison list should not contain "Test Bag"
```

Pattern: `/^the comparison list should( not)* contain "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/magento-step-definitions/then-the-comparison-list-should-contain

### When I empty the comparison list

Remove every product from the comparison list (each removal is confirmed). It does nothing when the list is empty.

```gherkin
When I empty the comparison list
And I empty the comparison list
When we empty the comparison list
Given I empty the comparison list
When empty the comparison list
```

Pattern: `/^(I |we )*empty the comparison list$/`

Docs: https://webship.co/docs/webship-js/2.0.x/magento-step-definitions/when-i-empty-the-comparison-list

### When I review the product with 4 stars, the summary "Good bag" and the text "It holds everything."

Submit a review of the product of the page: the Reviews tab is opened, the stars are set, the summary and the text are filled, and the form is sent. A guest gives a nickname; a customer's is prefilled. With "without a rating" the stars are left empty, for the validation scenario. Follow it with a message or a field error assertion.

```gherkin
When I review the product with 4 stars, the summary "Good bag" and the text "It holds everything."
When I review the product with 5 stars, the summary "Great" and the text "Would buy again." as "Gail"
And I review the product with 1 star, the summary "Poor" and the text "It broke."
When we review the product without a rating, the summary "No stars" and the text "Forgot the stars."
When I review the product with 3 stars, the summary "Fine" and the text "It is fine." as "Sam"
```

Pattern: `/^(I |we )*review the product (?:with (\d) stars?|without a rating), the summary "([^"]*)" and the text "([^"]*)"(?: as "([^"]*)")?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/magento-step-definitions/when-i-review-the-product-with-4-stars-the-summary-and-the-text

### When I subscribe "reader@example.com" to the newsletter

Subscribe an email address to the newsletter with the form of the footer. Follow it with a message or a field error assertion.

```gherkin
When I subscribe "reader@example.com" to the newsletter
When I subscribe "not-an-email" to the newsletter
And I subscribe "customer@example.com" to the newsletter
When we subscribe "reader@example.com" to the newsletter
When subscribe "another.reader@example.com" to the newsletter
```

Pattern: `/^(I |we )*subscribe "([^"]*)" to the newsletter$/`

Docs: https://webship.co/docs/webship-js/2.0.x/magento-step-definitions/when-i-subscribe-to-the-newsletter

### When I fill in the "First Name" store field with "Mia"

Fill a field of a store form (registration, contact, account) found by the label of its visible field. The generic `I fill in "Password" with "…"` of webship-js looks a field up by its label alone, and every store page also holds the hidden sign-in popup with an "Email" and a "Password" of its own: this step takes the field a person sees. A select takes the option text, a checkbox "yes" or "no".

```gherkin
When I fill in the "First Name" store field with "Mia"
When I fill in the "Password" store field with "Secret123456789!"
And I fill in the "Confirm Password" store field with "Secret123456789!"
When we fill in the "Email" store field with "mia@example.com"
When I fill in the "What’s on your mind?" store field with "A question."
```

Pattern: `/^(I |we )*fill in the "([^"]*)" store field with "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/magento-step-definitions/when-i-fill-in-the-store-field-with

### When I press the "Create an Account" store button

Press a button of the main content of a store page by its text ("Create an Account", "Submit", "Save", "Save Address") and wait for what follows. The header and the footer hold links and buttons with the same texts ("Create an Account", "Sign In"): this step takes the one of the form.

```gherkin
When I press the "Create an Account" store button
When I press the "Submit" store button
And I press the "Save" store button
When we press the "Save Address" store button
When I press the "Sign In" store button
```

Pattern: `/^(I |we )*press the "([^"]*)" store button$/`

Docs: https://webship.co/docs/webship-js/2.0.x/magento-step-definitions/when-i-press-the-store-button

### Then I should see the field error "This is a required field."

Assert the store shows (or does not show) a validation error under a field: of a store form (sign-in, registration, contact, review, newsletter, the product options) or of the checkout. With `for "…"` the error must belong to the field with that label.

```gherkin
Then I should see the field error "This is a required field."
Then I should see the field error "This is a required field." for "First Name"
And I should not see the field error "This is a required field." for "Email"
Then we should see the field error "Please enter a valid email address (Ex: johndoe@domain.com)."
Then I should see the field error "Please select one of each of the ratings above."
```

Pattern: `/^(I |we )*should( not)* see the field error "([^"]*)"(?: for "([^"]*)")?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/magento-step-definitions/then-i-should-see-the-field-error

### Then I should see the success message "You saved the product."

Assert a message of a given type with a given text is (or is not) on the page. Works in the admin panel and on the storefront. The text may be a part of the message.

```gherkin
Then I should see the success message "You saved the product."
Then I should see the error message "is not valid."
And I should not see the error message "This is a required field."
Then we should see the success message "You added Joust Duffle Bag to your shopping cart."
Then should see the notice message "Your search returned no results."
```

Pattern: `/^(I |we )*should( not)* see the (success|error|warning|notice) message "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/magento-step-definitions/then-i-should-see-the-success-message

### Then I should see a success message

Assert a message of a given type is (or is not) on the page, whatever its text.

```gherkin
Then I should see a success message
Then I should not see an error message
And I should see an error message
Then we should not see a warning message
Then should see a notice message
```

Pattern: `/^(I |we )*should( not)* see (?:a|an) (success|error|warning|notice) message$/`

Docs: https://webship.co/docs/webship-js/2.0.x/magento-step-definitions/then-i-should-see-a-success-message

### Then I should see the confirmation "Are you sure you want to delete this category?"

Assert the open confirmation dialog shows a text ("Are you sure you want to delete this category?").

```gherkin
Then I should see the confirmation "Are you sure you want to delete this category?"
Then I should see the confirmation "You haven't selected any items!"
And I should see the confirmation "Are you sure you want to delete this address?"
Then we should see the confirmation "Delete items"
Then should see the confirmation "Are you sure you want to delete the selected customers?"
```

Pattern: `/^(I |we )*should see the confirmation "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/magento-step-definitions/then-i-should-see-the-confirmation

### When I confirm the action

Press OK in the open confirmation dialog and wait for the action to finish.

```gherkin
When I confirm the action
And I confirm the action
When we confirm the action
When confirm the action
And we confirm the action
```

Pattern: `/^(I |we )*confirm the action$/`

Docs: https://webship.co/docs/webship-js/2.0.x/magento-step-definitions/when-i-confirm-the-action

### When I dismiss the confirmation

Press Cancel in the open confirmation dialog: the action does not run.

```gherkin
When I dismiss the confirmation
And I dismiss the confirmation
When we dismiss the confirmation
When dismiss the confirmation
And we dismiss the confirmation
```

Pattern: `/^(I |we )*dismiss the confirmation$/`

Docs: https://webship.co/docs/webship-js/2.0.x/magento-step-definitions/when-i-dismiss-the-confirmation

### When I wait for the page to settle

Wait until the page is settled: its scripts are loaded, its components are initialised, no request is in flight and no loading mask shows. The steps of this pack do it themselves; this step is for after a generic webship-js click or press.

```gherkin
When I wait for the page to settle
And I wait for the page to settle
When we wait for the page to settle
When wait for the page to settle
And we wait for the page to settle
```

Pattern: `/^(I |we )*wait for the page to settle$/`

Docs: https://webship.co/docs/webship-js/2.0.x/magento-step-definitions/when-i-wait-for-the-page-to-settle
