# @webship-js/shopware-steps

> Source: @webship-js/shopware-steps 2.0.2 (npm, MIT), https://github.com/webship/shopware-steps. Generated 2027-01-01 by scripts/refresh-knowledge.sh.

## Contents

- Then the dashboard should greet "Ada"
- When I open the "Products" list of the administration
- Then the administration menu should offer "Products"
- When I search the administration list for "Variant"
- Then the administration list should show "Variant product"
- Then the administration list should count 6 items
- When I open "Variant product" from the administration list
- When I delete "Test desk lamp" from the administration list
- When I create the product "Test desk lamp" priced "19.99" with 10 in stock
- When I save a new product without a name
- Then the administration should notify "Please fill in all required fields."
- Then the administration field "Name" should show the error "This field must not be empty."
- When I create the promotion "Test ten off" with the code "TESTTEN" for 10 percent off
- When I open the placed order in the administration
- When I change the order status to "In Progress"
- Then the order status should be "In Progress"
- Then the customer detail "Customer number" should be "WS-10001"
- When I go to the administration page "/sw/order/index"
- Then the administration should deny access
- When I add the product to the cart
- When I add "Main product" to the cart from the listing
- Then the cart panel should be open
- When I continue shopping
- When I open the cart page
- Then the cart should contain "Variant product"
- When I change the quantity of "Variant product" in the cart to 3
- When I remove "Variant product" from the cart
- When I apply the promotion code "TENOFF"
- Then the cart should say "2 products added to your shopping cart."
- Then the cart total should be "€59.97"
- Given the cart is empty
- When I go to the checkout
- When I open the category "Clothing" from the main navigation
- Then the listing should show 3 products
- Then the listing should show the product "Variant product"
- Then the listing should show the products in this order:
- When I filter the listing by "Blue" of "Colour"
- When I filter the listing by a price from "19" to "19.99"
- When I show only the products with free shipping
- Then the active filters should be "Blue"
- When I remove the active filter "Blue"
- When I sort the listing by "Price descending"
- When I search the shop for "main product"
- When I type "main prod" in the search box
- Then the search suggestions should include "Main product"
- Then the search should find 5 products
- When I open the product "Variant product"
- Then I should be on the product page of "Variant product"
- When I choose "Red" as the "Colour"
- Then the chosen "Colour" should be "Red"
- Then the product number should be "SWDEMO10005.3"
- Then the product price should be "€19.99"
- Then the path "/no-such-page" should show the page not found page
- When I check out as a guest with the email address "guest@example.org"
- When I continue the checkout without my details
- When I choose the payment method "Paid in advance"
- Then the chosen payment method should be "Paid in advance"
- When I accept the terms and conditions
- When I submit the order
- Then the order should be placed
- Then the order should not be placed until the terms are accepted
- Then the placed order should be paid with "Paid in advance"
- Then the order confirmation email should be sent to "guest@example.org"
- When I open "Orders" in my account
- Then my orders should list the placed order
- Then my default billing address should contain "1 Example Street"
- Given I am a logged in user with the "customer" user
- When I log in with the "customer" user
- When I sign in to the shop as "customer@example.com" with the password "not-the-right-one"
- When I log in to the administration as "editor" with the password "not-the-right-one"
- Given I am not logged in
- Then I should be signed in to the shop as "customer"
- Then I should be logged in to the administration as "editor"
- When I sign out of the shop
- When I log out of the administration
- Then the shop should refuse the sign-in with "Could not find an account that matches the given credentials."
- Then the administration should refuse the login with "Incorrect username or password."
- When I try to register with the email address of the "customer" user
- When I send the registration form empty
- Then the field "Email address" should show the error "This email address has already been registered."
- Given I accept only the technically required cookies
- Then I should see the cookie banner

Cucumber step definitions for Shopware 6, the open-source e-commerce platform (Community Edition), a pack for webship-js (Playwright and Cucumber): signing in to the storefront and to the administration and the refusals, categories, listing filters and sorting, search and its suggestions, product pages and variants, the cart and promotion codes, a guest's checkout, payment and shipping methods, the order and its confirmation email, the customer account, and the administration's lists, product and promotion forms, order status, customer details and the access a role has. What a scenario makes is removed at its end.

- Install: `npm install --save-dev @webship-js/shopware-steps`
- npm: https://www.npmjs.com/package/@webship-js/shopware-steps
- Source: https://github.com/webship/shopware-steps
- Docs: https://webship.co/docs/webship-js/2.0.x/shopware-step-definitions
- Load it: add `'node_modules/@webship-js/shopware-steps/tests/step-definitions/*.steps.js'` to `require` in cucumber.js, after the webship-js steps (the pack's README has the details).

## Steps (82)

### Then the dashboard should greet "Ada"

The dashboard greets the logged-in account by its first name ("Hello, Ada.", "Howdy, Eddie!"; the greeting itself changes from one visit to the next).

```gherkin
Then the dashboard should greet "Ada"
Then the dashboard should greet "Eddie"
And the dashboard should greet "Ada"
Then the dashboard should greet "Eddie"
And the dashboard should greet "Ada"
```

Pattern: `/^the dashboard should greet "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/shopware-step-definitions/then-the-dashboard-should-greet

### When I open the "Products" list of the administration

Open a list of the administration: Products, Orders, Customers, Promotions, Categories, Manufacturers or Properties.

```gherkin
When I open the "Products" list of the administration
When I open the "Orders" list of the administration
When we open the "Customers" list of the administration
And I open the "Promotions" list of the administration
When open the "Manufacturers" list of the administration
```

Pattern: `/^(I |we )*open the "([^"]*)" list of the administration$/`

Docs: https://webship.co/docs/webship-js/2.0.x/shopware-step-definitions/when-i-open-the-list-of-the-administration

### Then the administration menu should offer "Products"

The main navigation of the administration offers (or, with "not", does not offer) an entry: what the role of the account may reach.

```gherkin
Then the administration menu should offer "Products"
Then the administration menu should not offer "Orders"
And the administration menu should offer "Customers"
Then the administration menu should not offer "Customers"
And the administration menu should offer "Settings"
```

Pattern: `/^the administration menu should( not)? offer "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/shopware-step-definitions/then-the-administration-menu-should-offer

### When I search the administration list for "Variant"

Search the list on the page with its search box (the administration's own search, which filters the list).

```gherkin
When I search the administration list for "Variant"
When I search the administration list for "SWDEMO10001"
When we search the administration list for "Casey"
And I search the administration list for "nothing-like-this"
When search the administration list for "Main product"
```

Pattern: `/^(I |we )*search the administration list for "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/shopware-step-definitions/when-i-search-the-administration-list-for

### Then the administration list should show "Variant product"

The list on the page shows (or, with "not", does not show) a row with this text (a name, a number, an address).

```gherkin
Then the administration list should show "Variant product"
Then the administration list should not show "Main product"
And the administration list should show "customer@example.com"
Then the administration list should show "Test desk lamp"
Then the administration list should not show "Test desk lamp"
```

Pattern: `/^the administration list should( not)? show "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/shopware-step-definitions/then-the-administration-list-should-show

### Then the administration list should count 6 items

The header of the list on the page counts this many items ("Products (6)").

```gherkin
Then the administration list should count 6 items
Then the administration list should count 1 item
And the administration list should count 3 items
Then the administration list should count 0 items
Then the administration list should count 2 items
```

Pattern: `/^the administration list should count (\d+) items?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/shopware-step-definitions/then-the-administration-list-should-count-6-items

### When I open "Variant product" from the administration list

Open an item of the list on the page by the link of its row (its name or number).

```gherkin
When I open "Variant product" from the administration list
When I open "Casey Customer" from the administration list
When we open "Main product" from the administration list
And I open "Test desk lamp" from the administration list
When open "Customer, Casey" from the administration list
```

Pattern: `/^(I |we )*open "([^"]*)" from the administration list$/`

Docs: https://webship.co/docs/webship-js/2.0.x/shopware-step-definitions/when-i-open-from-the-administration-list

### When I delete "Test desk lamp" from the administration list

Delete an item of the list on the page with its row's actions menu ("Delete") and confirm the warning.

```gherkin
When I delete "Test desk lamp" from the administration list
When we delete "Test desk lamp" from the administration list
And I delete "Test ten off" from the administration list
When delete "Test desk lamp" from the administration list
When I delete "Test ten off" from the administration list
```

Pattern: `/^(I |we )*delete "([^"]*)" from the administration list$/`

Docs: https://webship.co/docs/webship-js/2.0.x/shopware-step-definitions/when-i-delete-from-the-administration-list

### When I create the product "Test desk lamp" priced "19.99" with 10 in stock

Create a product with the form of the administration: its name, its gross price (the shop's standard tax rate), and its stock; the shop numbers it. The form saves, and the product's page opens. The product is removed at the end of the scenario; its name must start with "Test ", so a run never takes a product of the shop for its own.

```gherkin
When I create the product "Test desk lamp" priced "19.99" with 10 in stock
When we create the product "Test garden chair" priced "49.00" with 3 in stock
And I create the product "Test lamp" priced "5" with 1 in stock
When create the product "Test desk lamp" priced "19.99" with 0 in stock
When I create the product "Test shelf" priced "120.50" with 25 in stock
```

Pattern: `/^(I |we )*create the product "([^"]*)" priced "([^"]*)" with (\d+) in stock$/`

Docs: https://webship.co/docs/webship-js/2.0.x/shopware-step-definitions/when-i-create-the-product-priced-with-10-in-stock

### When I save a new product without a name

Open the form of a new product and save it with nothing filled in. The form refuses it.

```gherkin
When I save a new product without a name
When we save a new product without a name
And I save a new product without a name
When save a new product without a name
When I save a new product without a name
```

Pattern: `/^(I |we )*save a new product without a name$/`

Docs: https://webship.co/docs/webship-js/2.0.x/shopware-step-definitions/when-i-save-a-new-product-without-a-name

### Then the administration should notify "Please fill in all required fields."

The administration shows a notification with this message ("Please fill in all required fields.").

```gherkin
Then the administration should notify "Please fill in all required fields."
Then the administration should notify "required fields"
And the administration should notify "Please fill in all required fields."
Then the administration should notify "Please fill in"
Then the administration should notify "all required fields"
```

Pattern: `/^the administration should notify "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/shopware-step-definitions/then-the-administration-should-notify

### Then the administration field "Name" should show the error "This field must not be empty."

A field of the administration's form on the page shows an error under it, by the field's label.

```gherkin
Then the administration field "Name" should show the error "This field must not be empty."
And the administration field "Name" should show the error "must not be empty"
Then the administration field "Name" should show the error "This field must not be empty."
Then the administration field "Price (gross)" should show the error "must not be empty"
And the administration field "Price (net)" should show the error "This field must not be empty."
```

Pattern: `/^the administration field "([^"]*)" should show the error "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/shopware-step-definitions/then-the-administration-field-should-show-the-error

### When I create the promotion "Test ten off" with the code "TESTTEN" for 10 percent off

Create a promotion with the forms of the administration: active, for the storefront, with a fixed code and a percentage off the cart. The promotion is removed at the end of the scenario; its name must start with "Test ".

```gherkin
When I create the promotion "Test ten off" with the code "TESTTEN" for 10 percent off
When we create the promotion "Test half off" with the code "TESTHALF" for 50 percent off
And I create the promotion "Test ten off" with the code "TESTTEN" for 10 percent off
When create the promotion "Test five off" with the code "TESTFIVE" for 5 percent off
When I create the promotion "Test quarter off" with the code "TESTQUARTER" for 25 percent off
```

Pattern: `/^(I |we )*create the promotion "([^"]*)" with the code "([^"]*)" for (\d+(?:\.\d+)?) percent off$/`

Docs: https://webship.co/docs/webship-js/2.0.x/shopware-step-definitions/when-i-create-the-promotion-with-the-code-for-10-percent-off

### When I open the placed order in the administration

Open the order placed in the scenario in the administration (its detail page, by the id the shop gave it).

```gherkin
When I open the placed order in the administration
When we open the placed order in the administration
And I open the placed order in the administration
When open the placed order in the administration
Then I open the placed order in the administration
```

Pattern: `/^(I |we )*open the placed order in the administration$/`

Docs: https://webship.co/docs/webship-js/2.0.x/shopware-step-definitions/when-i-open-the-placed-order-in-the-administration

### When I change the order status to "In Progress"

Change a status of the order on the page (its order, payment or delivery status) and confirm the dialog "Change status" without an email to the customer.

```gherkin
When I change the order status to "In Progress"
When I change the payment status to "Paid"
When we change the delivery status to "Shipped"
And I change the order status to "Cancelled"
When change the payment status to "Cancelled"
```

Pattern: `/^(I |we )*change the (order|payment|delivery) status to "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/shopware-step-definitions/when-i-change-the-order-status-to

### Then the order status should be "In Progress"

A status of the order on the page.

```gherkin
Then the order status should be "In Progress"
Then the payment status should be "Paid"
And the delivery status should be "Open"
Then the order status should be "Open"
Then the payment status should be "Open"
```

Pattern: `/^the (order|payment|delivery) status should be "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/shopware-step-definitions/then-the-order-status-should-be

### Then the customer detail "Customer number" should be "WS-10001"

A detail of the customer on the page (the account's terms: Customer number, Customer group, Account status, …).

```gherkin
Then the customer detail "Customer number" should be "WS-10001"
Then the customer detail "Customer group" should be "Standard customer group"
And the customer detail "Account status" should be "Active"
Then the customer detail "Language" should be "English"
Then the customer detail "Sales Channel" should be "Storefront"
```

Pattern: `/^the customer detail "([^"]*)" should be "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/shopware-step-definitions/then-the-customer-detail-should-be

### When I go to the administration page "/sw/order/index"

Open a page of the administration by its route (after "#" in /admin), as a person who types the address would.

```gherkin
When I go to the administration page "/sw/order/index"
When I go to the administration page "/sw/customer/index"
When we go to the administration page "/sw/settings/index"
And I go to the administration page "/sw/product/index"
When go to the administration page "/sw/promotion/v2/index"
```

Pattern: `/^(I |we )*go to the administration page "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/shopware-step-definitions/when-i-go-to-the-administration-page

### Then the administration should deny access

The administration shows its "Access denied" page: the role of the account may not open the page asked for.

```gherkin
Then the administration should deny access
And the administration should deny access
Then the administration should deny access
And the administration should deny access
Then the administration should deny access
```

Pattern: `/^the administration should deny access$/`

Docs: https://webship.co/docs/webship-js/2.0.x/shopware-step-definitions/then-the-administration-should-deny-access

### When I add the product to the cart

Add the product of the product page to the cart with its "Add to shopping cart" button, after setting the quantity when the step gives one. The off-canvas cart opens.

```gherkin
When I add the product to the cart
When I add 2 of the product to the cart
When we add the product to the cart
And I add 3 of the product to the cart
When add the product to the cart
```

Pattern: `/^(I |we )*add (?:(\d+) of )?the product to the cart$/`

Docs: https://webship.co/docs/webship-js/2.0.x/shopware-step-definitions/when-i-add-the-product-to-the-cart

### When I add "Main product" to the cart from the listing

Add a product of the listing on the page to the cart with the "Add to shopping cart" button of its box. The off-canvas cart opens.

```gherkin
When I add "Main product" to the cart from the listing
When we add "Main product with properties" to the cart from the listing
And I add "Main product, free shipping with highlighting" to the cart from the listing
When add "Main product" to the cart from the listing
When I add "Main product with advanced prices" to the cart from the listing
```

Pattern: `/^(I |we )*add "([^"]*)" to the cart from the listing$/`

Docs: https://webship.co/docs/webship-js/2.0.x/shopware-step-definitions/when-i-add-to-the-cart-from-the-listing

### Then the cart panel should be open

The off-canvas cart is open (or, with "not", closed).

```gherkin
Then the cart panel should be open
Then the cart panel should not be open
And the cart panel should be open
Then the cart panel should not be open
And the cart panel should not be open
```

Pattern: `/^the cart panel should( not)? be open$/`

Docs: https://webship.co/docs/webship-js/2.0.x/shopware-step-definitions/then-the-cart-panel-should-be-open

### When I continue shopping

Close the off-canvas cart with its "Continue shopping" button.

```gherkin
When I continue shopping
When we continue shopping
And I continue shopping
When continue shopping
Then I continue shopping
```

Pattern: `/^(I |we )*continue shopping$/`

Docs: https://webship.co/docs/webship-js/2.0.x/shopware-step-definitions/when-i-continue-shopping

### When I open the cart page

Open the cart page (from the off-canvas cart's "Display shopping cart" link when it is open).

```gherkin
When I open the cart page
When we open the cart page
And I open the cart page
When open the cart page
Then I open the cart page
```

Pattern: `/^(I |we )*open the cart page$/`

Docs: https://webship.co/docs/webship-js/2.0.x/shopware-step-definitions/when-i-open-the-cart-page

### Then the cart should contain "Variant product"

The cart holds (or, with "not", does not hold) a product, by its name; with a number, exactly that quantity of it.

```gherkin
Then the cart should contain "Variant product"
Then the cart should contain 2 of "Variant product"
Then the cart should not contain "Main product"
And the cart should contain 1 of "Main product"
Then the cart should contain the promotion "Test ten off"
```

Pattern: `/^the cart should( not)? contain (?:(\d+) of |(the promotion) )?"([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/shopware-step-definitions/then-the-cart-should-contain

### When I change the quantity of "Variant product" in the cart to 3

Change the quantity of an item of the cart: type it in the item's quantity field and leave the field; the cart updates.

```gherkin
When I change the quantity of "Variant product" in the cart to 3
When we change the quantity of "Main product" in the cart to 2
And I change the quantity of "Variant product" in the cart to 1
When change the quantity of "Main product" in the cart to 4
When I change the quantity of "Main product with properties" in the cart to 2
```

Pattern: `/^(I |we )*change the quantity of "([^"]*)" in the cart to (\d+)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/shopware-step-definitions/when-i-change-the-quantity-of-in-the-cart-to-3

### When I remove "Variant product" from the cart

Remove an item (a product or a promotion) from the cart with its "Remove … from shopping cart" button.

```gherkin
When I remove "Variant product" from the cart
When we remove "Main product" from the cart
And I remove "Test ten off" from the cart
When remove "Main product with properties" from the cart
When I remove "Main product" from the cart
```

Pattern: `/^(I |we )*remove "([^"]*)" from the cart$/`

Docs: https://webship.co/docs/webship-js/2.0.x/shopware-step-definitions/when-i-remove-from-the-cart

### When I apply the promotion code "TENOFF"

Apply a promotion code to the cart with its "Promo code" field.

```gherkin
When I apply the promotion code "TENOFF"
When we apply the promotion code "NO-SUCH-CODE"
And I apply the promotion code "TENOFF"
When apply the promotion code "WRONG"
When I apply the promotion code "NOPE"
```

Pattern: `/^(I |we )*apply the promotion code "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/shopware-step-definitions/when-i-apply-the-promotion-code

### Then the cart should say "2 products added to your shopping cart."

The cart shows this message (a success or a refusal: "2 products added to your shopping cart.", "Promo code added successfully.", 'Promo code "NOPE" could not be found.').

```gherkin
Then the cart should say "2 products added to your shopping cart."
Then the cart should say "Promo code added successfully."
Then the cart should say "Promo code \"NOPE\" could not be found."
And the cart should say "added to your shopping cart"
Then the cart should say "could not be found"
```

Pattern: `/^the cart should say "((?:[^"\\]|\\.)*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/shopware-step-definitions/then-the-cart-should-say

### Then the cart total should be "€59.97"

The total value of the cart, as the shop writes it ("€59.97"), read from the cart's own summary sentence (or the header's cart button).

```gherkin
Then the cart total should be "€59.97"
Then the cart total should be "€0.00"
And the cart total should be "€446.35"
Then the cart total should be "€39.98"
Then the cart total should be "€495.95"
```

Pattern: `/^the cart total should be "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/shopware-step-definitions/then-the-cart-total-should-be

### Given the cart is empty

Empty the cart of the browser's session (every item removed on the cart page): a clean start for a scenario.

```gherkin
Given the cart is empty
And the cart is empty
Given the cart is empty
When the cart is empty
And the cart is empty
```

Pattern: `/^the cart is empty$/`

Docs: https://webship.co/docs/webship-js/2.0.x/shopware-step-definitions/given-the-cart-is-empty

### When I go to the checkout

Go to the checkout from the cart: the off-canvas cart's or the cart page's "Go to checkout" link. A visitor is asked for the details first; a signed-in customer comes to the confirmation page.

```gherkin
When I go to the checkout
When we go to the checkout
And I go to the checkout
When go to the checkout
Then I go to the checkout
```

Pattern: `/^(I |we )*go to the checkout$/`

Docs: https://webship.co/docs/webship-js/2.0.x/shopware-step-definitions/when-i-go-to-the-checkout

### When I open the category "Clothing" from the main navigation

Open a category of the shop with its link in the storefront's main navigation.

```gherkin
When I open the category "Clothing" from the main navigation
When I open the category "Free time & electronics" from the main navigation
When we open the category "Clothing" from the main navigation
And I open the category "Home" from the main navigation
When open the category "Clothing" from the main navigation
```

Pattern: `/^(I |we )*open the category "([^"]*)" from the main navigation$/`

Docs: https://webship.co/docs/webship-js/2.0.x/shopware-step-definitions/when-i-open-the-category-from-the-main-navigation

### Then the listing should show 3 products

The listing on the page shows this many products.

```gherkin
Then the listing should show 3 products
Then the listing should show 1 product
And the listing should show 0 products
Then the listing should show 5 products
Then the listing should show 2 products
```

Pattern: `/^the listing should show (\d+) products?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/shopware-step-definitions/then-the-listing-should-show-3-products

### Then the listing should show the product "Variant product"

The listing on the page shows (or, with "not", does not show) a product, by its name.

```gherkin
Then the listing should show the product "Variant product"
Then the listing should not show the product "Main product"
And the listing should show the product "Main product with properties"
Then the listing should not show the product "Variant product"
Then the listing should show the product "Main product, free shipping with highlighting"
```

Pattern: `/^the listing should( not)? show the product "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/shopware-step-definitions/then-the-listing-should-show-the-product

### Then the listing should show the products in this order:

The products of the listing on the page, in their order, are these (one name a row, the first row the first product).

```gherkin
Then the listing should show the products in this order:
And the listing should show the products in this order:
Then the listing should show the products in this order:
And the listing should show the products in this order:
Then the listing should show the products in this order:
```

Pattern: `/^the listing should show the products in this order:$/`

Docs: https://webship.co/docs/webship-js/2.0.x/shopware-step-definitions/then-the-listing-should-show-the-products-in-this-order

### When I filter the listing by "Blue" of "Colour"

Filter the listing on the page by an option of a property (Colour, Size, …) or of the manufacturer: open the filter of that name in the filter panel and tick the option.

```gherkin
When I filter the listing by "Blue" of "Colour"
When I filter the listing by "XL" of "Size"
When we filter the listing by "Cotton" of "Material"
And I filter the listing by "Red" of "Colour"
When I filter the listing by "Men" of "Target group"
```

Pattern: `/^(I |we )*filter the listing by "([^"]*)" of "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/shopware-step-definitions/when-i-filter-the-listing-by-of

### When I filter the listing by a price from "19" to "19.99"

Filter the listing on the page by a price range: the "Price" filter's minimum and maximum (in the shop's currency).

```gherkin
When I filter the listing by a price from "19" to "19.99"
When I filter the listing by a price from "20" to "500"
When we filter the listing by a price from "0" to "10"
And I filter the listing by a price from "100" to "1000"
When I filter the listing by a price from "19.99" to "20"
```

Pattern: `/^(I |we )*filter the listing by a price from "([^"]*)" to "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/shopware-step-definitions/when-i-filter-the-listing-by-a-price-from-to

### When I show only the products with free shipping

Turn the "Free shipping" filter of the listing on.

```gherkin
When I show only the products with free shipping
When we show only the products with free shipping
And I show only the products with free shipping
When show only the products with free shipping
When I show only the products with free shipping
```

Pattern: `/^(I |we )*show only the products with free shipping$/`

Docs: https://webship.co/docs/webship-js/2.0.x/shopware-step-definitions/when-i-show-only-the-products-with-free-shipping

### Then the active filters should be "Blue"

The listing on the page has these filters on: the labels of the active filters, in order, separated by commas (or, with "no", none).

```gherkin
Then the active filters should be "Blue"
Then the active filters should be "Blue, XL"
Then there should be no active filters
And the active filters should be "Red"
And there should be no active filters
```

Pattern: `/^(?:the active filters should be "([^"]*)"|there should be no active filters)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/shopware-step-definitions/then-the-active-filters-should-be

### When I remove the active filter "Blue"

Take one active filter off the listing (its label's ×), or all of them ("Reset all").

```gherkin
When I remove the active filter "Blue"
When I reset all filters
And we remove the active filter "XL"
When I reset all filters
And I remove the active filter "Red"
```

Pattern: `/^(I |we )*(?:remove the active filter "([^"]*)"|reset all filters)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/shopware-step-definitions/when-i-remove-the-active-filter

### When I sort the listing by "Price descending"

Sort the listing on the page with its "Sorting" list: Name A-Z, Name Z-A, Price ascending, Price descending, Topseller (and Top results on the search page).

```gherkin
When I sort the listing by "Price descending"
When I sort the listing by "Name Z-A"
When we sort the listing by "Price ascending"
And I sort the listing by "Name A-Z"
When I sort the listing by "Topseller"
```

Pattern: `/^(I |we )*sort the listing by "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/shopware-step-definitions/when-i-sort-the-listing-by

### When I search the shop for "main product"

Search the shop with the search box of the header: type the words and press Enter; the search page opens.

```gherkin
When I search the shop for "main product"
When I search the shop for "variant"
When we search the shop for "SWDEMO10005"
And I search the shop for "nothing-like-this"
When search the shop for "properties"
```

Pattern: `/^(I |we )*search the shop for "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/shopware-step-definitions/when-i-search-the-shop-for

### When I type "main prod" in the search box

Type words in the search box of the header and wait for its suggestions (the shop suggests from the third letter).

```gherkin
When I type "main prod" in the search box
When I type "variant" in the search box
When we type "properties" in the search box
And I type "nothing-like-this" in the search box
When type "SWDEMO" in the search box
```

Pattern: `/^(I |we )*type "([^"]*)" in the search box$/`

Docs: https://webship.co/docs/webship-js/2.0.x/shopware-step-definitions/when-i-type-in-the-search-box

### Then the search suggestions should include "Main product"

The search box's suggestions include (or, with "not", do not include) a product, by its name.

```gherkin
Then the search suggestions should include "Main product"
Then the search suggestions should not include "Variant product"
And the search suggestions should include "Main product with properties"
Then the search suggestions should include "Variant product"
Then the search suggestions should not include "Main product"
```

Pattern: `/^the search suggestions should( not)? include "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/shopware-step-definitions/then-the-search-suggestions-should-include

### Then the search should find 5 products

The search page says how many products the search found ("5 products found for …").

```gherkin
Then the search should find 5 products
Then the search should find 1 product
And the search should find 0 products
Then the search should find 2 products
Then the search should find 3 products
```

Pattern: `/^the search should find (\d+) products?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/shopware-step-definitions/then-the-search-should-find-5-products

### When I open the product "Variant product"

Open the page of a product: its link on the page when the page shows one, otherwise found through the shop's search.

```gherkin
When I open the product "Variant product"
When I open the product "Main product"
When we open the product "Main product with properties"
And I open the product "Main product, free shipping with highlighting"
When open the product "Main product with advanced prices"
```

Pattern: `/^(I |we )*open the product "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/shopware-step-definitions/when-i-open-the-product

### Then I should be on the product page of "Variant product"

The product page shows this product: its heading is the name.

```gherkin
Then I should be on the product page of "Variant product"
Then I should be on the product page of "Main product"
And we should be on the product page of "Main product with properties"
Then I should be on the product page of "Main product with advanced prices"
Then should be on the product page of "Variant product"
```

Pattern: `/^(I |we )*should be on the product page of "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/shopware-step-definitions/then-i-should-be-on-the-product-page-of

### When I choose "Red" as the "Colour"

Choose an option of a variant group on the product page ("Select Colour", "Select Size"): the shop switches to the variant and loads its page.

```gherkin
When I choose "Red" as the "Colour"
When I choose "XL" as the "Size"
When we choose "White" as the "Colour"
And I choose "M" as the "Size"
When choose "Blue" as the "Colour"
```

Pattern: `/^(I |we )*choose "([^"]*)" as the "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/shopware-step-definitions/when-i-choose-as-the

### Then the chosen "Colour" should be "Red"

The option of a variant group chosen on the product page.

```gherkin
Then the chosen "Colour" should be "Red"
Then the chosen "Size" should be "M"
And the chosen "Colour" should be "Blue"
Then the chosen "Size" should be "XL"
Then the chosen "Colour" should be "White"
```

Pattern: `/^the chosen "([^"]*)" should be "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/shopware-step-definitions/then-the-chosen-should-be

### Then the product number should be "SWDEMO10005.3"

The product number the product page shows ("Product number: SWDEMO10005.3"); a variant has its own.

```gherkin
Then the product number should be "SWDEMO10005.3"
Then the product number should be "SWDEMO10001"
And the product number should be "SWDEMO10005.1"
Then the product number should be "SWDEMO10007.2"
Then the product number should be "SWDEMO10002"
```

Pattern: `/^the product number should be "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/shopware-step-definitions/then-the-product-number-should-be

### Then the product price should be "€19.99"

The price the product page shows, as the shop writes it ("€19.99").

```gherkin
Then the product price should be "€19.99"
Then the product price should be "€495.95"
And the product price should be "€20.00"
Then the product price should be "€19.99"
Then the product price should be "€495.95"
```

Pattern: `/^the product price should be "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/shopware-step-definitions/then-the-product-price-should-be

### Then the path "/no-such-page" should show the page not found page

Open a page of the storefront that does not exist, and read the shop's own "Page not found" page, with its status.

```gherkin
Then the path "/no-such-page" should show the page not found page
Then the path "/Clothing/Nothing-here/" should show the page not found page
And the path "/detail/0000" should show the page not found page
Then the path "/a/b/c" should show the page not found page
Then the path "/missing" should show the page not found page
```

Pattern: `/^the path "([^"]*)" should show the page not found page$/`

Docs: https://webship.co/docs/webship-js/2.0.x/shopware-step-definitions/then-the-path-should-show-the-page-not-found-page

### When I check out as a guest with the email address "guest@example.org"

Give the checkout's details as a guest: first and last name, an email address and an address in the shop's default country, with "Create a customer account." left unticked, then "Continue". The confirmation page opens. The guest customer the shop makes for the order is removed at the end of the scenario.

```gherkin
When I check out as a guest with the email address "guest@example.org"
When we check out as a guest with the email address "visitor@example.org"
And I check out as a guest with the email address "guest@example.com"
When check out as a guest with the email address "guest@example.org"
When I check out as a guest with the email address "shopper@example.org"
```

Pattern: `/^(I |we )*check out as a guest with the email address "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/shopware-step-definitions/when-i-check-out-as-a-guest-with-the-email-address

### When I continue the checkout without my details

Send the checkout's details form with nothing filled in: the browser keeps the form and marks the fields it needs.

```gherkin
When I continue the checkout without my details
When we continue the checkout without my details
And I continue the checkout without my details
When continue the checkout without my details
When I continue the checkout without my details
```

Pattern: `/^(I |we )*continue the checkout without my details$/`

Docs: https://webship.co/docs/webship-js/2.0.x/shopware-step-definitions/when-i-continue-the-checkout-without-my-details

### When I choose the payment method "Paid in advance"

Choose a payment method on the checkout's confirmation page (the shop's free built-in ones: Cash on delivery, Paid in advance, Invoice); the page reloads with it.

```gherkin
When I choose the payment method "Paid in advance"
When I choose the payment method "Invoice"
When we choose the payment method "Cash on delivery"
And I choose the payment method "Paid in advance"
When choose the payment method "Invoice"
```

Pattern: `/^(I |we )*choose the (payment|shipping) method "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/shopware-step-definitions/when-i-choose-the-payment-method

### Then the chosen payment method should be "Paid in advance"

The payment or shipping method chosen on the checkout's confirmation page.

```gherkin
Then the chosen payment method should be "Paid in advance"
Then the chosen shipping method should be "Standard"
And the chosen payment method should be "Cash on delivery"
Then the chosen shipping method should be "Express"
Then the chosen payment method should be "Invoice"
```

Pattern: `/^the chosen (payment|shipping) method should be "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/shopware-step-definitions/then-the-chosen-payment-method-should-be

### When I accept the terms and conditions

Tick the box of the general terms and conditions on the checkout's confirmation page.

```gherkin
When I accept the terms and conditions
When we accept the terms and conditions
And I accept the terms and conditions
When accept the terms and conditions
Given I accept the terms and conditions
```

Pattern: `/^(I |we )*accept the terms and conditions$/`

Docs: https://webship.co/docs/webship-js/2.0.x/shopware-step-definitions/when-i-accept-the-terms-and-conditions

### When I submit the order

Place the order with the confirmation page's "Submit order" button. When the shop takes it, its "Thank you" page opens; the order is removed at the end of the scenario. It asserts nothing more.

```gherkin
When I submit the order
When we submit the order
And I submit the order
When submit the order
Then I submit the order
```

Pattern: `/^(I |we )*submit the order$/`

Docs: https://webship.co/docs/webship-js/2.0.x/shopware-step-definitions/when-i-submit-the-order

### Then the order should be placed

The order was placed: the shop's "Thank you for your order" page shows, with the order's number.

```gherkin
Then the order should be placed
And the order should be placed
Then the order should be placed
And the order should be placed
Then the order should be placed
```

Pattern: `/^the order should be placed$/`

Docs: https://webship.co/docs/webship-js/2.0.x/shopware-step-definitions/then-the-order-should-be-placed

### Then the order should not be placed until the terms are accepted

The order was not placed: the browser is still on the confirmation page, and the box of the terms says it must be ticked.

```gherkin
Then the order should not be placed until the terms are accepted
And the order should not be placed until the terms are accepted
Then the order should not be placed until the terms are accepted
And the order should not be placed until the terms are accepted
Then the order should not be placed until the terms are accepted
```

Pattern: `/^the order should not be placed until the terms are accepted$/`

Docs: https://webship.co/docs/webship-js/2.0.x/shopware-step-definitions/then-the-order-should-not-be-placed-until-the-terms-are-accepted

### Then the placed order should be paid with "Paid in advance"

The "Thank you" page of the placed order shows this payment or shipping method.

```gherkin
Then the placed order should be paid with "Paid in advance"
Then the placed order should be shipped with "Standard"
And the placed order should be paid with "Cash on delivery"
Then the placed order should be shipped with "Express"
Then the placed order should be paid with "Invoice"
```

Pattern: `/^the placed order should be (paid|shipped) with "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/shopware-step-definitions/then-the-placed-order-should-be-paid-with

### Then the order confirmation email should be sent to "guest@example.org"

The shop sent the order confirmation email of the placed order to this address (read in the mail catcher, which the shop's mail goes to; the shop sends it from its message queue, so the step waits for it). The mails sent to the address are deleted at the end of the scenario.

```gherkin
Then the order confirmation email should be sent to "guest@example.org"
Then the order confirmation email should be sent to "customer@example.com"
And the order confirmation email should be sent to "visitor@example.org"
Then the order confirmation email should be sent to "guest@example.com"
And the order confirmation email should be sent to "shopper@example.org"
```

Pattern: `/^the order confirmation email should be sent to "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/shopware-step-definitions/then-the-order-confirmation-email-should-be-sent-to

### When I open "Orders" in my account

Open a page of the customer account from its menu: Overview, Your profile, Addresses, Orders.

```gherkin
When I open "Orders" in my account
When I open "Addresses" in my account
When we open "Your profile" in my account
And I open "Overview" in my account
When open "Orders" in my account
```

Pattern: `/^(I |we )*open "([^"]*)" in my account$/`

Docs: https://webship.co/docs/webship-js/2.0.x/shopware-step-definitions/when-i-open-in-my-account

### Then my orders should list the placed order

The customer account's orders page lists the order placed in the scenario (by its number), or, with "no", no order.

```gherkin
Then my orders should list the placed order
Then my orders should list no order
And my orders should list the placed order
Then my orders should list no order
And my orders should list no order
```

Pattern: `/^my orders should list (the placed order|no order)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/shopware-step-definitions/then-my-orders-should-list-the-placed-order

### Then my default billing address should contain "1 Example Street"

The account's overview or addresses page shows this text in an address (the default billing or shipping address).

```gherkin
Then my default billing address should contain "1 Example Street"
Then my default shipping address should contain "Berlin"
And my default billing address should contain "10115 Berlin"
Then my default shipping address should contain "Germany"
Then my default billing address should contain "Casey Customer"
```

Pattern: `/^my default (billing|shipping) address should contain "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/shopware-step-definitions/then-my-default-billing-address-should-contain

### Given I am a logged in user with the "customer" user

Sign in with an account of the users registry in cucumber.js (`worldParameters.users`), by its handle, and make sure the session is that account's: a customer account (area "storefront") in the storefront, an account of the administration (area "administration") in the administration. The first time in a run the account goes through the login form; after that its session is put back.

```gherkin
Given I am a logged in user with the "customer" user
Given I am a logged in user with the "administrator" user
Given we are a logged in user with the "editor" user
And I am a logged in user with the "customer" user
When I am a logged in user with the "editor" user
```

Pattern: `/^(I am|we are) a logged in user with the "([^"]*)" user$/`

Docs: https://webship.co/docs/webship-js/2.0.x/shopware-step-definitions/given-i-am-a-logged-in-user-with-the-user

### When I log in with the "customer" user

Sign in through the login form of its area with the username and the password of an account of the users registry, and assert nothing: the step to use when the scenario is about the login itself.

```gherkin
When I log in with the "customer" user
When I log in with the "editor" user
When we log in with the "administrator" user
And I log in with the "customer" user
When log in with the "editor" user
```

Pattern: `/^(I |we )*log in with the "([^"]*)" user$/`

Docs: https://webship.co/docs/webship-js/2.0.x/shopware-step-definitions/when-i-log-in-with-the-user

### When I sign in to the shop as "customer@example.com" with the password "not-the-right-one"

Fill in the storefront's login form with an email address and a password as typed in the step, and send it. It asserts nothing.

```gherkin
When I sign in to the shop as "customer@example.com" with the password "not-the-right-one"
When I sign in to the shop as "nobody@example.com" with the password "whatever1"
When we sign in to the shop as "customer@example.com" with the password "wrong-password"
And I sign in to the shop as "nobody@example.org" with the password "x1234567"
When sign in to the shop as "customer@example.com" with the password "nope12345"
```

Pattern: `/^(I |we )*sign in to the shop as "([^"]*)" with the password "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/shopware-step-definitions/when-i-sign-in-to-the-shop-as-with-the-password

### When I log in to the administration as "editor" with the password "not-the-right-one"

Fill in the administration's login form with a user name and a password as typed in the step, and send it. It asserts nothing.

```gherkin
When I log in to the administration as "editor" with the password "not-the-right-one"
When I log in to the administration as "nobody" with the password "whatever"
When we log in to the administration as "administrator" with the password "wrong"
And I log in to the administration as "nobody" with the password "x"
When log in to the administration as "editor" with the password "wrong-password"
```

Pattern: `/^(I |we )*log in to the administration as "([^"]*)" with the password "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/shopware-step-definitions/when-i-log-in-to-the-administration-as-with-the-password

### Given I am not logged in

Forget the browser's sessions, the storefront's and the administration's: a visitor.

```gherkin
Given I am not logged in
Given we are not logged in
And I am not logged in
When I am not logged in
Given I am not logged in
```

Pattern: `/^(I am|we are) not logged in$/`

Docs: https://webship.co/docs/webship-js/2.0.x/shopware-step-definitions/given-i-am-not-logged-in

### Then I should be signed in to the shop as "customer"

The storefront knows the session as this customer account of the users registry (its account pages open, with its email address), or, with "not", as no customer at all.

```gherkin
Then I should be signed in to the shop as "customer"
Then I should not be signed in to the shop
Then we should be signed in to the shop as "customer"
And I should not be signed in to the shop
Then I should be signed in to the shop as "customer"
```

Pattern: `/^(I |we )*should( not)? be signed in to the shop(?: as "([^"]*)")?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/shopware-step-definitions/then-i-should-be-signed-in-to-the-shop-as

### Then I should be logged in to the administration as "editor"

The administration knows the browser's session as this account of the users registry (its own API says so), or, with "not", as no account at all.

```gherkin
Then I should be logged in to the administration as "editor"
Then I should not be logged in to the administration
Then we should be logged in to the administration as "administrator"
And I should not be logged in to the administration
Then I should be logged in to the administration as "administrator"
```

Pattern: `/^(I |we )*should( not)? be logged in to the administration(?: as "([^"]*)")?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/shopware-step-definitions/then-i-should-be-logged-in-to-the-administration-as

### When I sign out of the shop

Sign out of the storefront with its "Log out" link (the account menu holds it on every page).

```gherkin
When I sign out of the shop
When we sign out of the shop
And I sign out of the shop
Then I sign out of the shop
When sign out of the shop
```

Pattern: `/^(I |we )*sign out of the shop$/`

Docs: https://webship.co/docs/webship-js/2.0.x/shopware-step-definitions/when-i-sign-out-of-the-shop

### When I log out of the administration

Log out of the administration through the account menu at the foot of its main menu ("Logout").

```gherkin
When I log out of the administration
When we log out of the administration
And I log out of the administration
Then I log out of the administration
When log out of the administration
```

Pattern: `/^(I |we )*log out of the administration$/`

Docs: https://webship.co/docs/webship-js/2.0.x/shopware-step-definitions/when-i-log-out-of-the-administration

### Then the shop should refuse the sign-in with "Could not find an account that matches the given credentials."

The storefront's login form refused the sign-in: its message is on the page, and the browser is still on the login page.

```gherkin
Then the shop should refuse the sign-in with "Could not find an account that matches the given credentials."
Then the shop should refuse the sign-in with "Could not find an account"
And the shop should refuse the sign-in with "matches the given credentials"
Then the shop should refuse the sign-in with "Could not find an account that matches"
Then the shop should refuse the sign-in with "given credentials"
```

Pattern: `/^the shop should refuse the sign-in with "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/shopware-step-definitions/then-the-shop-should-refuse-the-sign-in-with

### Then the administration should refuse the login with "Incorrect username or password."

The administration's login form refused the login: its error banner says so, and the browser is still on the login page.

```gherkin
Then the administration should refuse the login with "Incorrect username or password."
Then the administration should refuse the login with "Incorrect username or password"
And the administration should refuse the login with "Incorrect username"
Then the administration should refuse the login with "username or password"
Then the administration should refuse the login with "Incorrect"
```

Pattern: `/^the administration should refuse the login with "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/shopware-step-definitions/then-the-administration-should-refuse-the-login-with

### When I try to register with the email address of the "customer" user

Send the storefront's registration form for a new customer account with the email address of an account of the users registry (which exists), and the other fields filled in. The shop must refuse it: the step fails before it sends anything when the address is not one of the registry's customer accounts, so a scenario never makes an account.

```gherkin
When I try to register with the email address of the "customer" user
When we try to register with the email address of the "customer" user
And I try to register with the email address of the "customer" user
When try to register with the email address of the "customer" user
When I try to register with the email address of the "customer" user
```

Pattern: `/^(I |we )*try to register with the email address of the "([^"]*)" user$/`

Docs: https://webship.co/docs/webship-js/2.0.x/shopware-step-definitions/when-i-try-to-register-with-the-email-address-of-the-user

### When I send the registration form empty

Send the storefront's registration form with nothing filled in. Nothing is sent: the browser keeps the form and marks the fields it needs.

```gherkin
When I send the registration form empty
When we send the registration form empty
And I send the registration form empty
When send the registration form empty
When I send the registration form empty
```

Pattern: `/^(I |we )*send the registration form empty$/`

Docs: https://webship.co/docs/webship-js/2.0.x/shopware-step-definitions/when-i-send-the-registration-form-empty

### Then the field "Email address" should show the error "This email address has already been registered."

A field of the storefront's form on the page is marked invalid with this message under it (the check of the browser before sending, or the shop's answer after).

```gherkin
Then the field "Email address" should show the error "This email address has already been registered."
Then the field "First name" should show the error "Input should not be empty."
And the field "City" should show the error "Input should not be empty."
Then the field "Street address" should show the error "should not be empty"
Then the field "Postal code" should show the error "Input should not be empty."
```

Pattern: `/^the field "([^"]*)" should show the error "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/shopware-step-definitions/then-the-field-should-show-the-error

### Given I accept only the technically required cookies

Answer the cookie banner of the storefront with "Only technically required" (when it shows), so it does not cover the page.

```gherkin
Given I accept only the technically required cookies
When I accept only the technically required cookies
And we accept only the technically required cookies
Given accept only the technically required cookies
Given I accept only the technically required cookies
```

Pattern: `/^(I |we )*accept only the technically required cookies$/`

Docs: https://webship.co/docs/webship-js/2.0.x/shopware-step-definitions/given-i-accept-only-the-technically-required-cookies

### Then I should see the cookie banner

The cookie banner of the storefront shows (or, with "not", does not show).

```gherkin
Then I should see the cookie banner
Then I should not see the cookie banner
And we should see the cookie banner
Then should not see the cookie banner
And I should not see the cookie banner
```

Pattern: `/^(I |we )*should( not)? see the cookie banner$/`

Docs: https://webship.co/docs/webship-js/2.0.x/shopware-step-definitions/then-i-should-see-the-cookie-banner
