# @webship-js/opencart-steps

> Source: @webship-js/opencart-steps 2.0.2 (npm, MIT), https://github.com/webship/opencart-steps. Generated 2027-01-01 by scripts/refresh-knowledge.sh.

## Contents

- When I open "Address Book" in my account
- Then my address book should list "1 Webship Street"
- When I add the address:
- When I delete the address "3 Webship Lane"
- Then my order history should list my order as "Pending"
- Then my wish list should list "iPhone"
- When I remove "iPhone" from my wish list
- When I go to "Products" in the administration
- Then the administration menu should offer "Products"
- Then the dashboard should show "Total Orders" as "0"
- Then the administration list should show "Canon EOS 5D"
- When I start a new product "Webship test product"
- When I set "Model" to "WT-1" in the "Data" tab
- When I save the form
- Then the field "Model" should say "Product Model must be greater than 1 and less than 64 characters!"
- When I delete the product "Webship test product" in the administration
- Given there is no product "Webship test product"
- When I open the order I placed in the administration
- Then the order status should be "Pending"
- When I change the order status to "Processing"
- Then the order history should list "Processing"
- When I go to the cart
- Then the cart should list "Canon EOS 5D"
- When I change the quantity of "Canon EOS 5D" in the cart to 2
- When I remove "Canon EOS 5D" from the cart
- Then the cart should show "Sub-Total" as "$100.00"
- When I apply the coupon "WEBSHIP10"
- Then the cart should be empty
- When I go to the checkout
- When I check out as a guest with:
- When I ship to my address "1 Webship Street"
- Then the checkout field "E-Mail" should say "E-Mail Address does not appear to be valid!"
- When I choose the shipping method "Flat Shipping Rate"
- When I choose the payment method "Cash On Delivery"
- Then the order summary should show "Total" as "$130.00"
- When I confirm the order
- Then the order should be placed
- Given I am logged in to the shop as "customer"
- Given I am logged in to the administration as "admin"
- When I log in to the administration with the username "administrator" and the password "wrong"
- Then the login should be refused with "No match for Username and/or Password."
- Then I should be logged in to the administration as "Administrator Test"
- When I go to the category "Desktops"
- When I search the shop for "Apple"
- Then the product list should show "Canon EOS 5D"
- Then the product list should show "iMac", "MacBook" in this order
- Then the product "MacBook" of the list should read "$602.00"
- When I go to the product "Canon EOS 5D"
- Then the product page should show "Brand" as "Apple"
- When I choose "Red" for the option "Select"
- When I add the product to the cart
- When I add "iPhone" to the cart from the list
- When I add the product to my wish list
- Then the shop should say "Success: You have added Canon EOS 5D to your shopping cart!"
- Then the option "Select" should say "Select required!"
- Then the cart button should read "1 item(s) - $122.00"

Cucumber step definitions for OpenCart shops, a plugin for webship-js (Playwright and Cucumber): the storefront (categories, search, a product with options, the cart and its coupon, the checkout as a guest and as a customer), the customer's account (orders, the address book, the wish list) and the administration (the login and the dashboard, products and categories created, edited and deleted, an order and its status, the customers, coupons).

- Install: `npm install --save-dev @webship-js/opencart-steps`
- npm: https://www.npmjs.com/package/@webship-js/opencart-steps
- Source: https://github.com/webship/opencart-steps
- Docs: https://webship.co/docs/webship-js/2.0.x/opencart-step-definitions
- Load it: add `'node_modules/@webship-js/opencart-steps/tests/step-definitions/*.steps.js'` to `require` in cucumber.js, after the webship-js steps (the pack's README has the details).

## Steps (56)

### When I open "Address Book" in my account

Open a page of the customer's account by the link of "My Account": "Address Book", "Wish List", "Order History", "Edit Account", "Newsletter".

```gherkin
When I open "Address Book" in my account
When we open "Wish List" in our account
And I open "Order History" in my account
When I open "Edit Account" in my account
When I open "Newsletter" in my account
```

Pattern: `/^(?:I|we) open "([^"]*)" in (?:my|our) account$/`

Docs: https://webship.co/docs/webship-js/2.0.x/opencart-step-definitions/when-i-open-in-my-account

### Then my address book should list "1 Webship Street"

The address book lists an address (by a part of it: a street, a city), or does not; "as the default" checks it is the default one.

```gherkin
Then my address book should list "1 Webship Street"
Then my address book should list "1 Webship Street" as the default
And our address book should not list "3 Webship Lane"
Then my address book should list "Manchester"
Then my address book should list "3 Webship Lane" as the default
```

Pattern: `/^(?:my|our) address book should( not)? list "([^"]*)"( as the default)?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/opencart-step-definitions/then-my-address-book-should-list

### When I add the address:

Add an address with the address book's "New Address" (a table of a label and its value: First Name, Last Name, Address 1, City, Post Code, Country, Region / State, and "Default Address" Yes or No), then "Continue". The address goes when the scenario ends.

```gherkin
When I add the address:
When we add the address:
And I add the address:
When I add the address:
Then we add the address:
```

Pattern: `/^(?:I|we) add the address:$/`

Docs: https://webship.co/docs/webship-js/2.0.x/opencart-step-definitions/when-i-add-the-address

### When I delete the address "3 Webship Lane"

Delete an address of the address book with the delete button of its row (a part of it names it).

```gherkin
When I delete the address "3 Webship Lane"
When we delete the address "Manchester"
And I delete the address "3 Webship Lane"
When I delete the address "M1 1AE"
When we delete the address "3 Webship Lane"
```

Pattern: `/^(?:I|we) delete the address "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/opencart-step-definitions/when-i-delete-the-address

### Then my order history should list my order as "Pending"

The order history lists the order the scenario placed, with its status, or the history is empty.

```gherkin
Then my order history should list my order as "Pending"
Then our order history should list our order as "Processing"
And my order history should list my order as "Pending"
Then my order history should be empty
Then our order history should be empty
```

Pattern: `/^(?:my|our) order history should (?:list (?:my|our) order as "([^"]*)"|(be empty))$/`

Docs: https://webship.co/docs/webship-js/2.0.x/opencart-step-definitions/then-my-order-history-should-list-my-order-as

### Then my wish list should list "iPhone"

The wish list lists a product, or does not.

```gherkin
Then my wish list should list "iPhone"
Then our wish list should not list "MacBook"
And my wish list should list "Canon EOS 5D"
Then my wish list should not list "iPhone"
Then my wish list should list "MacBook Air"
```

Pattern: `/^(?:my|our) wish list should( not)? list "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/opencart-step-definitions/then-my-wish-list-should-list

### When I remove "iPhone" from my wish list

Remove a product from the wish list with the remove button of its row.

```gherkin
When I remove "iPhone" from my wish list
When we remove "MacBook" from our wish list
And I remove "Canon EOS 5D" from my wish list
When I remove "iPhone" from my wish list
When we remove "MacBook Air" from our wish list
```

Pattern: `/^(?:I|we) remove "([^"]*)" from (?:my|our) wish list$/`

Docs: https://webship.co/docs/webship-js/2.0.x/opencart-step-definitions/when-i-remove-from-my-wish-list

### When I go to "Products" in the administration

Open a screen of the administration by its menu item: "Dashboard", "Products", "Categories", "Orders", "Customers", "Coupons" (or any item of the menu, by its name).

```gherkin
When I go to "Products" in the administration
Given I am on "Orders" in the administration
When we go to "Customers" in the administration
And I go to "Coupons" in the administration
When I go to "Categories" in the administration
```

Pattern: `/^(?:(?:I|we) go to|(?:I am|we are) on) "([^"]*)" in the administration$/`

Docs: https://webship.co/docs/webship-js/2.0.x/opencart-step-definitions/when-i-go-to-in-the-administration

### Then the administration menu should offer "Products"

The administration's menu offers an item to the account logged in, or does not (its user group's permissions).

```gherkin
Then the administration menu should offer "Products"
Then the administration menu should not offer "Orders"
And the administration menu should offer "Categories"
Then the administration menu should not offer "Customers"
Then the administration menu should offer "Coupons"
```

Pattern: `/^the administration menu should( not)? offer "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/opencart-step-definitions/then-the-administration-menu-should-offer

### Then the dashboard should show "Total Orders" as "0"

A tile of the dashboard shows a value: "Total Orders", "Total Sales", "Total Customers", "People Online".

```gherkin
Then the dashboard should show "Total Orders" as "0"
Then the dashboard should show "Total Customers" as "1"
And the dashboard should show "Total Sales" as "0"
Then the dashboard should show "People Online" as "0"
Then the dashboard should show "Total Orders" as "1"
```

Pattern: `/^the dashboard should show "([^"]*)" as "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/opencart-step-definitions/then-the-dashboard-should-show-as

### Then the administration list should show "Canon EOS 5D"

The list of the screen (products, categories, orders, customers, coupons) shows a row with a text, with another text in the same row; or shows none.

```gherkin
Then the administration list should show "Canon EOS 5D"
Then the administration list should show "customer@example.com" with "Customer Test"
And the administration list should not show "Webship test product"
Then the administration list should show "Webship Ten" with "WEBSHIP10"
Then the administration list should show "MacBook" with "Product 16"
```

Pattern: `/^the administration list should( not)? show "([^"]*)"(?: with "([^"]*)")?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/opencart-step-definitions/then-the-administration-list-should-show

### When I start a new product "Webship test product"

Start a new product, category or coupon from its list's "Add New", with its name (and the meta title and SEO keyword a product and a category ask for). Set the other fields, then save. Every one of that name is deleted when the scenario ends.

```gherkin
When I start a new product "Webship test product"
When we start a new category "Webship test category"
And I start a new coupon "Webship test coupon"
When I start a new product "Webship test camera"
When we start a new category "Webship test lenses"
```

Pattern: `/^(?:I|we) start a new (product|category|coupon) "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/opencart-step-definitions/when-i-start-a-new-product

### When I set "Model" to "WT-1" in the "Data" tab

Set a field of the form on the screen by its label (a text, a list's option, a switch "on" or "off"), in a tab of the form when one is named.

```gherkin
When I set "Model" to "WT-1" in the "Data" tab
When we set "Price" to "12.50" in the "Data" tab
And I set "Code" to "WTEST"
When I set "Discount" to "5"
When I set "Status" to "on" in the "Data" tab
```

Pattern: `/^(?:I|we) set "([^"]*)" to "([^"]*)"(?: in the "([^"]*)" tab)?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/opencart-step-definitions/when-i-set-to-in-the-tab

### When I save the form

Press the "Save" of the form on the screen. Assert the shop's answer next.

```gherkin
When I save the form
When we save the form
And I save the form
Then I save the form
When we save the form
```

Pattern: `/^(?:I|we) save the form$/`

Docs: https://webship.co/docs/webship-js/2.0.x/opencart-step-definitions/when-i-save-the-form

### Then the field "Model" should say "Product Model must be greater than 1 and less than 64 characters!"

A field of the form says what is wrong with it once saved.

```gherkin
Then the field "Model" should say "Product Model must be greater than 1 and less than 64 characters!"
Then the field "Product Name" should say "Product Name must be greater than 1 and less than 255 characters!"
And the field "Code" should say "Code must be between 3 and 20 characters!"
Then the field "Meta Tag Title" should say "Meta Title must be greater than 1 and less than 255 characters!"
Then the field "Category Name" should say "Category Name must be between 1 and 255 characters!"
```

Pattern: `/^the field "([^"]*)" should say "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/opencart-step-definitions/then-the-field-should-say

### When I delete the product "Webship test product" in the administration

Delete a product, a category or a coupon with its list's "Delete": the box of its row ticked, the button pressed, the question answered yes.

```gherkin
When I delete the product "Webship test product" in the administration
When we delete the category "Webship test category" in the administration
And I delete the coupon "Webship test coupon" in the administration
When I delete the product "Webship test camera" in the administration
When we delete the coupon "Webship test coupon" in the administration
```

Pattern: `/^(?:I|we) delete the (product|category|coupon) "([^"]*)" in the administration$/`

Docs: https://webship.co/docs/webship-js/2.0.x/opencart-step-definitions/when-i-delete-the-product-in-the-administration

### Given there is no product "Webship test product"

No product, category or coupon of this name is left in the shop (an earlier run's, stopped half way): the manager's session deletes every one with the list's own Delete.

```gherkin
Given there is no product "Webship test product"
Given there is no category "Webship test category"
And there is no coupon "Webship test coupon"
Given there is no product "Webship test camera"
Given there is no category "Webship test lenses"
```

Pattern: `/^there is no (product|category|coupon) "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/opencart-step-definitions/given-there-is-no-product

### When I open the order I placed in the administration

Open, in the administration, the order this scenario placed (the newest of its buyer).

```gherkin
When I open the order I placed in the administration
When we open the order we placed in the administration
And I open the order I placed in the administration
When I open the order I placed in the administration
Then we open the order we placed in the administration
```

Pattern: `/^(?:I|we) open the order (?:I|we) placed in the administration$/`

Docs: https://webship.co/docs/webship-js/2.0.x/opencart-step-definitions/when-i-open-the-order-i-placed-in-the-administration

### Then the order status should be "Pending"

The status of the order on the screen (the last of its history).

```gherkin
Then the order status should be "Pending"
Then the order status should be "Processing"
And the order status should be "Shipped"
Then the order status should be "Complete"
Then the order status should be "Pending"
```

Pattern: `/^the order status should be "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/opencart-step-definitions/then-the-order-status-should-be

### When I change the order status to "Processing"

Change the status of the order on the screen with its "History": the status chosen, "Add History" pressed. The customer is not notified.

```gherkin
When I change the order status to "Processing"
When we change the order status to "Shipped"
And I change the order status to "Complete"
When I change the order status to "Canceled"
When we change the order status to "Processing"
```

Pattern: `/^(?:I|we) change the order status to "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/opencart-step-definitions/when-i-change-the-order-status-to

### Then the order history should list "Processing"

The history of the order on the screen lists a status (with a comment, when one is named).

```gherkin
Then the order history should list "Processing"
Then the order history should list "Pending"
And the order history should list "Shipped"
Then the order history should not list "Complete"
Then the order history should list "Processing" with "No"
```

Pattern: `/^the order history should( not)? list "([^"]*)"(?: with "([^"]*)")?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/opencart-step-definitions/then-the-order-history-should-list

### When I go to the cart

Open the cart page ("Shopping Cart" in the header).

```gherkin
When I go to the cart
Given I am on the cart
When we go to the cart
And I go to the cart
Given we are on the cart
```

Pattern: `/^(?:(?:I|we) go to|(?:I am|we are) on) the cart$/`

Docs: https://webship.co/docs/webship-js/2.0.x/opencart-step-definitions/when-i-go-to-the-cart

### Then the cart should list "Canon EOS 5D"

The cart lists a product (with a line of its own: an option, its model), or does not.

```gherkin
Then the cart should list "Canon EOS 5D"
Then the cart should list "Canon EOS 5D" with "Select: Red"
And the cart should not list "MacBook"
Then the cart should list "iPhone" with "Model: product 11"
Then the cart should list "MacBook" with "$602.00"
```

Pattern: `/^the cart should( not)? list "([^"]*)"(?: with "([^"]*)")?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/opencart-step-definitions/then-the-cart-should-list

### When I change the quantity of "Canon EOS 5D" in the cart to 2

Change the quantity of a product of the cart and press its "Update".

```gherkin
When I change the quantity of "Canon EOS 5D" in the cart to 2
When we change the quantity of "MacBook" in the cart to 3
And I change the quantity of "iPhone" in the cart to 1
When I change the quantity of "Canon EOS 5D" in the cart to 5
When I change the quantity of "MacBook" in the cart to 2
```

Pattern: `/^(?:I|we) change the quantity of "([^"]*)" in the cart to (\d+)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/opencart-step-definitions/when-i-change-the-quantity-of-in-the-cart-to-2

### When I remove "Canon EOS 5D" from the cart

Remove a product from the cart with the "Remove" of its row.

```gherkin
When I remove "Canon EOS 5D" from the cart
When we remove "MacBook" from the cart
And I remove "iPhone" from the cart
When I remove "HP LP3065" from the cart
When we remove "Canon EOS 5D" from the cart
```

Pattern: `/^(?:I|we) remove "([^"]*)" from the cart$/`

Docs: https://webship.co/docs/webship-js/2.0.x/opencart-step-definitions/when-i-remove-from-the-cart

### Then the cart should show "Sub-Total" as "$100.00"

A total of the cart, by its label ("Sub-Total", "Eco Tax (-2.00)", "VAT (20%)", "Coupon (WEBSHIP10)", "Total") and its value; or a total the cart does not show. A fixed tax counts once per line of the cart here, and once per item in a line's own total: the two do not always add up the same.

```gherkin
Then the cart should show "Sub-Total" as "$100.00"
Then the cart should show "Total" as "$122.00"
And the cart should show "VAT (20%)" as "$20.00"
Then the cart should show "Coupon (WEBSHIP10)" as "$-10.00"
Then the cart should not show "Coupon (WEBSHIP10)"
```

Pattern: `/^the cart should( not)? show "([^"]*)"(?: as "([^"]*)")?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/opencart-step-definitions/then-the-cart-should-show-as

### When I apply the coupon "WEBSHIP10"

Apply a coupon code in the cart's "Use Coupon Code". Assert the shop's answer next.

```gherkin
When I apply the coupon "WEBSHIP10"
When we apply the coupon "NO-SUCH-CODE"
And I apply the coupon "WEBSHIP10"
When I apply the coupon "2222"
When we apply the coupon "WEBSHIP10"
```

Pattern: `/^(?:I|we) apply the coupon "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/opencart-step-definitions/when-i-apply-the-coupon

### Then the cart should be empty

The cart is empty ("Your shopping cart is empty!").

```gherkin
Then the cart should be empty
And the cart should be empty
Then the cart should be empty
But the cart should be empty
Then the cart should be empty
```

Pattern: `/^the cart should be empty$/`

Docs: https://webship.co/docs/webship-js/2.0.x/opencart-step-definitions/then-the-cart-should-be-empty

### When I go to the checkout

Open the checkout. A customer logged in checks out with its own account; the order it places is taken away when the scenario ends.

```gherkin
When I go to the checkout
Given I am on the checkout
When we go to the checkout
And I go to the checkout
Given we are on the checkout
```

Pattern: `/^(?:(?:I|we) go to|(?:I am|we are) on) the checkout$/`

Docs: https://webship.co/docs/webship-js/2.0.x/opencart-step-definitions/when-i-go-to-the-checkout

### When I check out as a guest with:

Check out as a guest: "Guest Checkout", the visitor's details and shipping address (a table of a label and its value: First Name, Last Name, E-Mail, Address 1, City, Post Code, Country, Region / State), then "Continue". Assert the shop's answer next. The order it places is taken away when the scenario ends.

```gherkin
When I check out as a guest with:
When we check out as a guest with:
And I check out as a guest with:
When I check out as a guest with:
Then we check out as a guest with:
```

Pattern: `/^(?:I|we) check out as a guest with:$/`

Docs: https://webship.co/docs/webship-js/2.0.x/opencart-step-definitions/when-i-check-out-as-a-guest-with

### When I ship to my address "1 Webship Street"

The customer logged in ships to one of its own addresses: "I want to use an existing address", then the address by a part of it (a street, a city). Assert the shop's answer next.

```gherkin
When I ship to my address "1 Webship Street"
When we ship to our address "London"
And I ship to my address "1 Webship Street"
When I ship to my address "SW1A 1AA"
When we ship to our address "1 Webship Street"
```

Pattern: `/^(?:I|we) ship to (?:my|our) address "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/opencart-step-definitions/when-i-ship-to-my-address

### Then the checkout field "E-Mail" should say "E-Mail Address does not appear to be valid!"

A field of the checkout says what is wrong with it, by the label a person reads.

```gherkin
Then the checkout field "E-Mail" should say "E-Mail Address does not appear to be valid!"
Then the checkout field "First Name" should say "First Name must be between 1 and 32 characters!"
And the checkout field "City" should say "City must be between 2 and 128 characters!"
Then the checkout field "Post Code" should say "Postcode must be between 2 and 10 characters!"
Then the checkout field "Region / State" should say "Please select a region / state!"
```

Pattern: `/^the checkout field "([^"]*)" should say "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/opencart-step-definitions/then-the-checkout-field-should-say

### When I choose the shipping method "Flat Shipping Rate"

Choose the shipping method of the order in its dialog, by its name ("Flat Shipping Rate").

```gherkin
When I choose the shipping method "Flat Shipping Rate"
When we choose the shipping method "Flat Shipping Rate"
And I choose the shipping method "Flat Shipping Rate - $8.00"
When I choose the shipping method "Free Shipping"
When we choose the shipping method "Pickup From Store"
```

Pattern: `/^(?:I|we) choose the shipping method "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/opencart-step-definitions/when-i-choose-the-shipping-method

### When I choose the payment method "Cash On Delivery"

Choose the payment method of the order in its dialog, by its name ("Cash On Delivery", "Bank Transfer").

```gherkin
When I choose the payment method "Cash On Delivery"
When we choose the payment method "Bank Transfer"
And I choose the payment method "Cash On Delivery"
When I choose the payment method "Bank Transfer"
When we choose the payment method "Cash On Delivery"
```

Pattern: `/^(?:I|we) choose the payment method "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/opencart-step-definitions/when-i-choose-the-payment-method

### Then the order summary should show "Total" as "$130.00"

A line of the order's summary at the bottom of the checkout ("Sub-Total", "Flat Shipping Rate", "VAT (20%)", "Total"), with its value.

```gherkin
Then the order summary should show "Total" as "$130.00"
Then the order summary should show "Flat Shipping Rate" as "$5.00"
And the order summary should show "Sub-Total" as "$100.00"
Then the order summary should show "VAT (20%)" as "$21.00"
Then the order summary should show "Coupon (WEBSHIP10)" as "$-10.00"
```

Pattern: `/^the order summary should show "([^"]*)" as "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/opencart-step-definitions/then-the-order-summary-should-show-as

### When I confirm the order

Press the payment's "Confirm Order" and wait for the shop's page of a placed order (or its refusal). The order is taken away when the scenario ends.

```gherkin
When I confirm the order
When we confirm the order
And I confirm the order
Then I confirm the order
When we confirm the order
```

Pattern: `/^(?:I|we) confirm the order$/`

Docs: https://webship.co/docs/webship-js/2.0.x/opencart-step-definitions/when-i-confirm-the-order

### Then the order should be placed

The shop placed the order: its page "Your order has been placed!".

```gherkin
Then the order should be placed
And the order should be placed
Then the order should be placed
But the order should be placed
Then the order should be placed
```

Pattern: `/^the order should be placed$/`

Docs: https://webship.co/docs/webship-js/2.0.x/opencart-step-definitions/then-the-order-should-be-placed

### Given I am logged in to the shop as "customer"

Log in to the storefront as an account of the users registry, by its handle, through the shop's login form (the customer logs in with its address). The account's pages then carry the session's token.

```gherkin
Given I am logged in to the shop as "customer"
Given we are logged in to the shop as "customer"
And I am logged in to the shop as "customer"
Given I log in to the shop as "customer"
When I log in to the shop as "customer"
```

Pattern: `/^(?:(?:I am|we are) logged in|(?:I|we) log in) to the shop as "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/opencart-step-definitions/given-i-am-logged-in-to-the-shop-as

### Given I am logged in to the administration as "admin"

Log in to the administration as an account of the users registry, by its handle, through its login form. Its screens then carry the session's token.

```gherkin
Given I am logged in to the administration as "admin"
Given we are logged in to the administration as "editor"
And I am logged in to the administration as "admin"
Given I log in to the administration as "editor"
When I log in to the administration as "admin"
```

Pattern: `/^(?:(?:I am|we are) logged in|(?:I|we) log in) to the administration as "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/opencart-step-definitions/given-i-am-logged-in-to-the-administration-as

### When I log in to the administration with the username "administrator" and the password "wrong"

Send the administration's login form with a user name and a password. The step does not expect the login to work: assert the outcome with the next step. A refused login of the administration is not recorded by the shop.

```gherkin
When I log in to the administration with the username "administrator" and the password "wrong"
When we log in to the administration with the username "nobody" and the password "Wrong-password-1"
And I log in to the administration with the username "editor" and the password "not-the-password"
When I log in to the administration with the username "administrator" and the password "dD.123123ddd"
When I log in to the administration with the username "" and the password ""
```

Pattern: `/^(?:I|we) log in to the administration with the username "([^"]*)" and the password "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/opencart-step-definitions/when-i-log-in-to-the-administration-with-the-username-and-the-password

### Then the login should be refused with "No match for Username and/or Password."

The login form refused the last login, with a message of the shop.

```gherkin
Then the login should be refused with "No match for Username and/or Password."
Then the login should be refused with "No match for Username"
And the login should be refused with "Password."
Then the login should be refused with "No match"
Then the login should be refused with "No match for Username and/or Password"
```

Pattern: `/^the login should be refused with "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/opencart-step-definitions/then-the-login-should-be-refused-with

### Then I should be logged in to the administration as "Administrator Test"

The administration shows an account as the one logged in: the name in its header.

```gherkin
Then I should be logged in to the administration as "Administrator Test"
Then we should be logged in to the administration as "Editor Test"
And I should be logged in to the administration as "Administrator"
Then I should be logged in to the administration as "Editor"
Then I should be logged in to the administration as "Test"
```

Pattern: `/^(?:I|we) should be logged in to the administration as "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/opencart-step-definitions/then-i-should-be-logged-in-to-the-administration-as

### When I go to the category "Desktops"

Open a category from the shop's menu, by its name ("Desktops", "Laptops & Notebooks", "Components").

```gherkin
When I go to the category "Desktops"
Given I am on the category "Laptops & Notebooks"
When we go to the category "Components"
And I go to the category "MP3 Players"
Given we are on the category "Tablets"
```

Pattern: `/^(?:(?:I|we) go to|(?:I am|we are) on) the category "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/opencart-step-definitions/when-i-go-to-the-category

### When I search the shop for "Apple"

Search the shop with the search box of its header.

```gherkin
When I search the shop for "Apple"
When we search the shop for "MacBook"
And I search the shop for "Canon"
When I search the shop for "nothing like this"
When I search the shop for "iPhone"
```

Pattern: `/^(?:I|we) search the shop for "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/opencart-step-definitions/when-i-search-the-shop-for

### Then the product list should show "Canon EOS 5D"

The product list on the page (a category, a search) shows a product, or does not.

```gherkin
Then the product list should show "Canon EOS 5D"
Then the product list should not show "MacBook"
And the product list should show "iMac"
Then the product list should show "MacBook Air"
But the product list should not show "Nokia"
```

Pattern: `/^the product list should( not)? show "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/opencart-step-definitions/then-the-product-list-should-show

### Then the product list should show "iMac", "MacBook" in this order

The product list shows these products first, in this order.

```gherkin
Then the product list should show "iMac", "MacBook" in this order
Then the product list should show "Canon EOS 5D", "Nikon D300" in this order
And the product list should show "MacBook", "MacBook Air" in this order
Then the product list should show "HP LP3065", "MacBook Pro" in this order
Then the product list should show "Canon EOS 5D", "HP LP3065" in this order
```

Pattern: `/^the product list should show ((?:"[^"]*",? ?)+) in this order$/`

Docs: https://webship.co/docs/webship-js/2.0.x/opencart-step-definitions/then-the-product-list-should-show-in-this-order

### Then the product "MacBook" of the list should read "$602.00"

A product box of the list reads a text: its price ("$602.00"), "Ex Tax: $500.00", its description.

```gherkin
Then the product "MacBook" of the list should read "$602.00"
Then the product "MacBook" of the list should read "Ex Tax: $500.00"
And the product "iPhone" of the list should read "$123.20"
Then the product "Canon EOS 5D" of the list should not read "$1,000.00"
Then the product "HP LP3065" of the list should read "Ex Tax: $100.00"
```

Pattern: `/^the product "([^"]*)" of the list should( not)? read "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/opencart-step-definitions/then-the-product-of-the-list-should-read

### When I go to the product "Canon EOS 5D"

Open a product's page by its name, through the shop's search.

```gherkin
When I go to the product "Canon EOS 5D"
Given I am on the product "MacBook"
When we go to the product "iPhone"
And I go to the product "HP LP3065"
Given we are on the product "MacBook Air"
```

Pattern: `/^(?:(?:I|we) go to|(?:I am|we are) on) the product "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/opencart-step-definitions/when-i-go-to-the-product

### Then the product page should show "Brand" as "Apple"

A detail of the product's page, by its label: "Brand", "Product Code", "Reward Points", "Availability".

```gherkin
Then the product page should show "Brand" as "Apple"
Then the product page should show "Availability" as "In Stock"
And the product page should show "Product Code" as "Product 3"
Then the product page should show "Reward Points" as "200"
Then the product page should show "Brand" as "Canon"
```

Pattern: `/^the product page should show "([^"]*)" as "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/opencart-step-definitions/then-the-product-page-should-show-as

### When I choose "Red" for the option "Select"

Choose a value of an option of the product, by the option's label: a list, a choice or a box to tick.

```gherkin
When I choose "Red" for the option "Select"
When we choose "Medium" for the option "Radio"
And I choose "Checkbox 2" for the option "Checkbox"
When I choose "Blue" for the option "Select"
When I choose "Small" for the option "Radio"
```

Pattern: `/^(?:I|we) choose "([^"]*)" for the option "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/opencart-step-definitions/when-i-choose-for-the-option

### When I add the product to the cart

Press "Add to Cart" on the product's page, with a quantity when one is named. Assert the shop's answer next.

```gherkin
When I add the product to the cart
When I add the product to the cart with a quantity of 3
And we add the product to the cart
When we add the product to the cart with a quantity of 2
When I add the product to the cart with a quantity of 1
```

Pattern: `/^(?:I|we) add the product to the cart(?: with a quantity of (\d+))?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/opencart-step-definitions/when-i-add-the-product-to-the-cart

### When I add "iPhone" to the cart from the list

Press "Add to Cart" on a product box of the list on the page. A product with options it asks for opens its page instead.

```gherkin
When I add "iPhone" to the cart from the list
When we add "MacBook" to the cart from the list
And I add "iMac" to the cart from the list
When I add "Canon EOS 5D" to the cart from the list
When we add "HTC Touch HD" to the cart from the list
```

Pattern: `/^(?:I|we) add "([^"]*)" to the cart from the list$/`

Docs: https://webship.co/docs/webship-js/2.0.x/opencart-step-definitions/when-i-add-to-the-cart-from-the-list

### When I add the product to my wish list

Press "Add to Wish List" on the product's page. The wish list of the customer logged in gets it back out when the scenario ends.

```gherkin
When I add the product to my wish list
When we add the product to our wish list
And I add the product to my wish list
When I add the product to my wish list
Then we add the product to our wish list
```

Pattern: `/^(?:I|we) add the product to (?:my|our) wish list$/`

Docs: https://webship.co/docs/webship-js/2.0.x/opencart-step-definitions/when-i-add-the-product-to-my-wish-list

### Then the shop should say "Success: You have added Canon EOS 5D to your shopping cart!"

The shop answers with an alert holding a text ("Success: You have added …", "Warning: …"), on the storefront and in the administration.

```gherkin
Then the shop should say "Success: You have added Canon EOS 5D to your shopping cart!"
Then the shop should say "Warning: Coupon is either invalid, expired or reached its usage limit!"
And the shop should say "Success: You have modified products!"
Then the shop should say "Success: You have changed shipping method!"
Then the shop should say "Success: Your coupon discount has been applied!"
```

Pattern: `/^the shop should say "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/opencart-step-definitions/then-the-shop-should-say

### Then the option "Select" should say "Select required!"

An option of the product's page says why the product was not added ("Select required!").

```gherkin
Then the option "Select" should say "Select required!"
Then the option "Radio" should say "Radio required!"
And the option "Checkbox" should say "Checkbox required!"
Then the option "Text" should say "Text required!"
Then the option "Delivery Date" should say "Delivery Date required!"
```

Pattern: `/^the option "([^"]*)" should say "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/opencart-step-definitions/then-the-option-should-say

### Then the cart button should read "1 item(s) - $122.00"

The cart button of the header reads its count and total ("1 item(s) - $122.00"). Its total is the cart's: a fixed tax (the demo's Eco Tax) counts once per line of the cart, so two of one product read "2 item(s) - $242.00".

```gherkin
Then the cart button should read "1 item(s) - $122.00"
Then the cart button should read "0 item(s) - $0.00"
And the cart button should read "3 item(s)"
Then the cart button should read "2 item(s) - $242.00"
Then the cart button should read "$602.00"
```

Pattern: `/^the cart button should read "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/opencart-step-definitions/then-the-cart-button-should-read
