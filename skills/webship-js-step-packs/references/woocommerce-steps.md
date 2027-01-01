# @webship-js/woocommerce-steps

> Source: @webship-js/woocommerce-steps 2.0.4 (npm, MIT), https://github.com/webship/woocommerce-steps. Generated 2027-01-01 by scripts/refresh-knowledge.sh.

## Contents

- When I log in to the store as "customer"
- Given I am on my "Orders" account page
- Then my order history should list the last placed order
- When I open the last placed order in my order history
- Then my billing address should contain "Los Angeles"
- When I change my billing address:
- When I open the last placed order in the admin
- Then the orders list should include the last placed order
- Then the order status should be "On hold"
- When I change the order status to "Completed"
- Then the order notes should include "Order status changed from On hold to Completed."
- When I add the order note "A note of the webship-js suite"
- Then the order should belong to a guest
- When I delete the last placed order
- Then the products list should include "Suite Mug"
- When I open the product "Suite Mug" in the admin
- When I move the product "Suite Mug" to the trash
- When I delete the product "Suite Mug" permanently
- Given there is no product "Suite Mug"
- When I delete the orders of "must-fail@example.com"
- Given my cart is empty
- Then the mini cart should show 1 item
- When I open the mini cart
- Then the mini cart should contain "Beanie"
- Then the cart should contain "Hoodie"
- When I change the cart quantity of "Beanie" to 2
- Then the cart quantity of "Beanie" should be 2
- When I remove "Beanie" from the cart
- Then the cart should be empty
- When I apply the coupon "suite10"
- Then the cart should have the coupon "suite10"
- When I remove the coupon "suite10"
- Then the cart subtotal should be "$45.00"
- When I fill in the checkout email with "guest@example.com"
- When I fill in the shipping address:
- When I choose the "Flat rate" shipping method
- When I choose the "Check payments" payment method
- When I place the order
- Then I should see the order confirmation
- Then the order total should be "$23.00"
- Then I should see the field error "Please enter a valid email address"
- Then an email with the subject "order has been received" should be sent to "guest@example.com"
- Then no email should be sent to "customer"
- Then the email with the subject "order has been received" to "guest@example.com" should contain "Beanie"
- Then the email with the subject "order has been received" to "guest@example.com" should be about the last placed order
- When I choose "Blue" for the product option "Color"
- Then the product option "Color" should be "Blue"
- When I set the product quantity to 2
- When I add the product to the cart
- Then adding the product to the cart should be refused with "Please select some product options"
- Then the product price should be "$45.00"
- Then the product should be on sale
- When I open the "Additional information" product tab
- Given I am on the shop
- Then the product list should have 16 products
- Then the result count should be "Showing 1–16 of 17 results"
- Then I should see the product "Beanie" in the product list
- When I open the product "Hoodie" from the product list
- When I sort the product list by "Sort by price: low to high"
- Then the product list should be ordered by price ascending
- When I go to the next page of the product list
- Then the product list should be on page 2
- When I add "Beanie" to the cart from the product list
- When I open the category "Hoodies"
- Then every product of the product list should be in the category "Hoodies"
- When I search the store for "hoodie"
- Then the breadcrumbs should be "Home / Shop"
- Then I should see the success message "“Hoodie” has been added to your cart."
- Then I should not see the coming soon page

Cucumber step definitions for shops on WordPress with WooCommerce, a plugin for webship-js (Playwright and Cucumber): the product list (sorting, pages, categories, search), the product page (options, quantity, add to cart), the mini cart, the cart (quantities, removal, coupons, totals), the checkout as a guest and as a customer with the offline payments, the order confirmation, the customer's account (orders, addresses), the administration of products, orders and coupons, and the order e-mails. It brings @webship-js/wordpress-steps along for the login and the administration area.

- Install: `npm install --save-dev @webship-js/woocommerce-steps`
- npm: https://www.npmjs.com/package/@webship-js/woocommerce-steps
- Source: https://github.com/webship/woocommerce-steps
- Docs: https://webship.co/docs/webship-js/2.0.x
- Load it: add `'node_modules/@webship-js/woocommerce-steps/tests/step-definitions/*.steps.js'` to `require` in cucumber.js, after the webship-js steps (the pack's README has the details).

## Steps (69)

### When I log in to the store as "customer"

Log in with the login form of the store's account page ("My account"), as an account of the users registry; the step waits for the account's dashboard. With "with the password", the password is the one given (a refused login, whose message the next step reads).

```gherkin
When I log in to the store as "customer"
When we log in to the store as "customer"
And I log in to the store as "shop_manager"
When I log in to the store as "customer" with the password "wrong-password"
When we log in to the store as "customer" with the password "not-the-password"
```

Pattern: `/^(I |we )*log in to the store as "([^"]*)"(?: with the password "([^"]*)")?$/`

### Given I am on my "Orders" account page

Open a page of the customer's account by the name of its link in the account's menu ("Dashboard", "Orders", "Downloads", "Addresses", "Account details"), as a person clicks it.

```gherkin
Given I am on my "Orders" account page
When I go to my "Addresses" account page
Given we are on our "Dashboard" account page
When we go to our "Account details" account page
And I go to my "Orders" account page
```

Pattern: `/^(?:(?:I am |we are )+on|(?:I |we )*go to) (?:my|our) "([^"]*)" account page$/`

### Then my order history should list the last placed order

Assert the customer's order history (the account's "Orders" page) lists, or does not list, the order the scenario placed last, and with "as" its status as the history shows it.

```gherkin
Then my order history should list the last placed order
And my order history should list the last placed order as "Processing"
Then our order history should list the last placed order as "On hold"
Then my order history should not list the last placed order
And my order history should list the last placed order as "Completed"
```

Pattern: `/^(?:my|our) order history should( not)* list the last placed order(?: as "([^"]*)")?$/`

### When I open the last placed order in my order history

Open the order the scenario placed last from the customer's order history, with its "View" button.

```gherkin
When I open the last placed order in my order history
When we open the last placed order in our order history
And I open the last placed order in my order history
When I open the last placed order in my order history
And we open the last placed order in our order history
```

Pattern: `/^(I |we )*open the last placed order in (?:my|our) order history$/`

### Then my billing address should contain "Los Angeles"

Assert the billing or shipping address the account's "Addresses" page shows contains a text (a name, a street, a city).

```gherkin
Then my billing address should contain "Los Angeles"
And my shipping address should contain "2 Test Avenue"
Then our billing address should contain "Casey Customer"
Then my billing address should not contain "San Diego"
And my shipping address should not contain "1 Suite Road"
```

Pattern: `/^(?:my|our) (billing|shipping) address should( not)* contain "([^"]*)"$/`

### When I change my billing address:

Change the billing or shipping address of the account from a table of fields (the labels its form shows: First name, Last name, Country / Region, Street address, Town / City, State, ZIP Code, Phone, Email address) and values; the step saves the form and waits for the store's answer.

```gherkin
When I change my billing address:
When we change our shipping address:
And I change my shipping address:
When I change my billing address:
And we change our billing address:
```

Pattern: `/^(I |we )*change (?:my|our) (billing|shipping) address:$/`

### When I open the last placed order in the admin

Open the order the scenario placed last in the store's administration, as a person finds it: its number searched for in the orders list, its link opened.

```gherkin
When I open the last placed order in the admin
When we open the last placed order in the admin
And I open the last placed order in the admin
When I open the last placed order in the admin
And we open the last placed order in the admin
```

Pattern: `/^(I |we )*open the last placed order in the admin$/`

### Then the orders list should include the last placed order

Assert the orders list of the administration lists, or does not list, the order the scenario placed last, and with "as" its status as the list shows it.

```gherkin
Then the orders list should include the last placed order
And the orders list should include the last placed order as "On hold"
Then the orders list should include the last placed order as "Processing"
Then the orders list should not include the last placed order
And the orders list should include the last placed order as "Completed"
```

Pattern: `/^the orders list should( not)* include the last placed order(?: as "([^"]*)")?$/`

### Then the order status should be "On hold"

Assert the status of an order, as the page shows it: the "Status" menu of the order's screen in the administration, or the line "… is currently Processing." of the order's page in the customer's account.

```gherkin
Then the order status should be "On hold"
And the order status should be "Processing"
Then the order status should be "Completed"
Then the order status should not be "Pending payment"
And the order status should not be "Cancelled"
```

Pattern: `/^the order status should( not)* be "([^"]*)"$/`

### When I change the order status to "Completed"

Change the status of the order on its screen in the administration, by the label of the status ("Completed", "Processing", "On hold", "Cancelled"), and save it with "Update"; the step waits for the screen's "Order updated."

```gherkin
When I change the order status to "Completed"
When we change the order status to "Processing"
And I change the order status to "Cancelled"
When I change the order status to "On hold"
And we change the order status to "Completed"
```

Pattern: `/^(I |we )*change the order status to "([^"]*)"$/`

### Then the order notes should include "Order status changed from On hold to Completed."

Assert the notes of the order on its screen in the administration (the store's own notes, "Order status changed from On hold to Completed.", "Email “Completed order” sent.", and the shop's private notes) include, or do not include, a text.

```gherkin
Then the order notes should include "Order status changed from On hold to Completed."
And the order notes should include "Completed order"
Then the order notes should include "A note of the webship-js suite"
Then the order notes should not include "Order status changed to Cancelled"
And the order notes should include "New order"
```

Pattern: `/^the order notes should( not)* include "([^"]*)"$/`

### When I add the order note "A note of the webship-js suite"

Add a private note to the order on its screen in the administration (the "Add note" box); the step waits until the note is in the order's notes.

```gherkin
When I add the order note "A note of the webship-js suite"
When we add the order note "Packed and ready to ship"
And I add the order note "Called the customer"
When I add the order note "A note of the webship-js suite"
And we add the order note "Gift wrapped"
```

Pattern: `/^(I |we )*add the order note "([^"]*)"$/`

### Then the order should belong to a guest

Assert who the order on its screen in the administration belongs to: a guest (no account: the "Customer" field is empty), or an account of the users registry.

```gherkin
Then the order should belong to a guest
Then the order should belong to "customer"
And the order should belong to a guest
And the order should belong to "customer"
Then the order should belong to "shop_manager"
```

Pattern: `/^the order should belong to (?:a guest|"([^"]*)")$/`

### When I delete the last placed order

Delete the order the scenario placed last, as a person does in the administration: "Move to trash" on its screen, then "Delete permanently" in the trash. The scenario leaves the shop as it found it.

```gherkin
When I delete the last placed order
When we delete the last placed order
And I delete the last placed order
When I delete the last placed order
And we delete the last placed order
```

Pattern: `/^(I |we )*delete the last placed order$/`

### Then the products list should include "Suite Mug"

Assert the products list or the coupons list of the administration includes, or does not include, an entry by its name (a coupon by its code); the list is searched for it, as a person does with a long list.

```gherkin
Then the products list should include "Suite Mug"
And the coupons list should include "suite10"
Then the products list should not include "Suite Mug"
Then the coupons list should not include "suite10"
And the products list should include "Beanie"
```

Pattern: `/^the (product|coupon)s list should( not)* include "([^"]*)"$/`

### When I open the product "Suite Mug" in the admin

Open a product or a coupon in its editor in the administration, by its name (a coupon by its code), from its list.

```gherkin
When I open the product "Suite Mug" in the admin
When we open the coupon "suite10" in the admin
And I open the product "Beanie" in the admin
When I open the coupon "suite5" in the admin
And we open the product "Suite Mug" in the admin
```

Pattern: `/^(I |we )*open the (product|coupon) "([^"]*)" in the admin$/`

### When I move the product "Suite Mug" to the trash

Move a product or a coupon to the trash, with the "Trash" link of its row in its list; the step waits for the list's notice ("1 product moved to the Trash.").

```gherkin
When I move the product "Suite Mug" to the trash
When we move the coupon "suite10" to the trash
And I move the coupon "suite5" to the trash
When I move the product "Suite Mug" to the trash
And we move the product "Suite Mug" to the trash
```

Pattern: `/^(I |we )*move the (product|coupon) "([^"]*)" to the trash$/`

### When I delete the product "Suite Mug" permanently

Delete a product or a coupon for good: from the trash of its list, with the "Delete Permanently" link of its row (an entry that is not in the trash yet is moved there first).

```gherkin
When I delete the product "Suite Mug" permanently
When we delete the coupon "suite10" permanently
And I delete the coupon "suite5" permanently
When I delete the product "Suite Mug" permanently
And we delete the product "Suite Mug" permanently
```

Pattern: `/^(I |we )*delete the (product|coupon) "([^"]*)" permanently$/`

### Given there is no product "Suite Mug"

Make sure the store has no product or coupon of a name (a coupon by its code), in its list or in its trash: what an earlier run that stopped half way left is deleted for good. A scenario that creates an entry starts with it. The account logged in must be allowed to delete them.

```gherkin
Given there is no product "Suite Mug"
Given there is no coupon "suite10"
And there is no product "Suite Mug"
And there is no coupon "suite5"
Given there is no coupon "suite10"
```

Pattern: `/^there is no (product|coupon) "([^"]*)"$/`

### When I delete the orders of "must-fail@example.com"

Delete for good every order of an email address (the billing email the checkout took): the orders list searched for it, the rows moved to the trash, then deleted from the trash. A run of the suite cleans up the orders of its test addresses with it.

```gherkin
When I delete the orders of "must-fail@example.com"
When we delete the orders of "guest@example.com"
And I delete the orders of "must-fail@example.com"
When I delete the orders of "gina.guest@example.com"
And we delete the orders of "guest@example.com"
```

Pattern: `/^(I |we )*delete the orders of "([^"]*)"$/`

### Given my cart is empty

Empty the cart of the browser's session (its products and its coupons) through the store's cart API, the one the cart page uses itself: a scenario that starts from an empty cart says so. A cart page on the screen is loaded again.

```gherkin
Given my cart is empty
Given our cart is empty
And my cart is empty
Given my cart is empty
And our cart is empty
```

Pattern: `/^(?:my|our) cart is empty$/`

### Then the mini cart should show 1 item

Assert the number of items the mini cart in the header counts (its badge, and the name of its button: "Number of items in the cart: 2").

```gherkin
Then the mini cart should show 1 item
And the mini cart should show 2 items
Then the mini cart should show 0 items
Then the mini cart should show 3 items
And the mini cart should show 1 item
```

Pattern: `/^the mini cart should show (\d+) items?$/`

### When I open the mini cart

Open the mini cart: its drawer with the products of the cart, the subtotal, and the links to the cart and the checkout.

```gherkin
When I open the mini cart
When we open the mini cart
And I open the mini cart
When I open the mini cart
And we open the mini cart
```

Pattern: `/^(I |we )*open the mini cart$/`

### Then the mini cart should contain "Beanie"

Assert a product is (or is not) in the mini cart's drawer, by the name it shows. Open the mini cart first.

```gherkin
Then the mini cart should contain "Beanie"
And the mini cart should contain "Hoodie"
Then the mini cart should not contain "Cap"
Then the mini cart should contain "Album"
But the mini cart should not contain "Beanie"
```

Pattern: `/^the mini cart should( not)* contain "([^"]*)"$/`

### Then the cart should contain "Hoodie"

Assert a product is (or is not) in the cart, on the cart page or in the checkout's order summary, by the name the cart shows.

```gherkin
Then the cart should contain "Hoodie"
And the cart should contain "Beanie"
Then the cart should not contain "Cap"
Then the cart should contain "V-Neck T-Shirt"
But the cart should not contain "Beanie"
```

Pattern: `/^the cart should( not)* contain "([^"]*)"$/`

### When I change the cart quantity of "Beanie" to 2

Change the quantity of a product in the cart, in its quantity field, as a person types it; the step waits until the cart holds that quantity.

```gherkin
When I change the cart quantity of "Beanie" to 2
When we change the cart quantity of "Hoodie" to 3
And I change the cart quantity of "Cap" to 1
When I change the cart quantity of "Beanie" to 5
And we change the cart quantity of "Polo" to 2
```

Pattern: `/^(I |we )*change the cart quantity of "([^"]*)" to (\d+)$/`

### Then the cart quantity of "Beanie" should be 2

Assert the quantity of a product in the cart.

```gherkin
Then the cart quantity of "Beanie" should be 2
And the cart quantity of "Hoodie" should be 1
Then the cart quantity of "Cap" should be 3
Then the cart quantity of "Beanie" should be 1
And the cart quantity of "Polo" should be 2
```

Pattern: `/^the cart quantity of "([^"]*)" should be (\d+)$/`

### When I remove "Beanie" from the cart

Remove a product from the cart with its "Remove" link; the step waits until the cart no longer holds it.

```gherkin
When I remove "Beanie" from the cart
When we remove "Hoodie" from the cart
And I remove "Cap" from the cart
When I remove "V-Neck T-Shirt" from the cart
And we remove "Beanie" from the cart
```

Pattern: `/^(I |we )*remove "([^"]*)" from the cart$/`

### Then the cart should be empty

Assert the cart is empty: no product, and the cart page shows its empty state ("Your cart is empty", "Return to shop").

```gherkin
Then the cart should be empty
And the cart should be empty
Then the cart should be empty
Then the cart should be empty
And the cart should be empty
```

Pattern: `/^the cart should be empty$/`

### When I apply the coupon "suite10"

Apply a coupon in the cart or the checkout: open "Add coupons", type the code, press "Apply". The step waits for the store's answer, which is either the coupon on the cart or the reason under the field ("the field error").

```gherkin
When I apply the coupon "suite10"
When we apply the coupon "SUITE10"
And I apply the coupon "no-such-coupon"
When I apply the coupon "suite5"
And we apply the coupon "suite10"
```

Pattern: `/^(I |we )*apply the coupon "([^"]*)"$/`

### Then the cart should have the coupon "suite10"

Assert the cart has (or has not) a coupon, by its code (letter case aside: the store keeps codes in lower case).

```gherkin
Then the cart should have the coupon "suite10"
And the cart should have the coupon "SUITE10"
Then the cart should not have the coupon "suite10"
Then the cart should have the coupon "suite5"
But the cart should not have the coupon "no-such-coupon"
```

Pattern: `/^the cart should( not)* have the coupon "([^"]*)"$/`

### When I remove the coupon "suite10"

Remove a coupon from the cart, with the remove button of its chip under "Discount".

```gherkin
When I remove the coupon "suite10"
When we remove the coupon "SUITE10"
And I remove the coupon "suite5"
When I remove the coupon "suite10"
And we remove the coupon "suite5"
```

Pattern: `/^(I |we )*remove the coupon "([^"]*)"$/`

### Then the cart subtotal should be "$45.00"

Assert a line of the totals of the cart or the checkout, as the page shows it: the subtotal, the discount (with its minus sign), the shipping, the tax, or the order total ("Estimated total" in the cart, "Total" at the checkout).

```gherkin
Then the cart subtotal should be "$45.00"
And the cart discount should be "-$4.50"
Then the cart shipping should be "$5.00"
Then the cart order total should be "$45.50"
And the cart tax should be "$0.00"
```

Pattern: `/^the cart (subtotal|shipping|discount|tax|order total) should be "([^"]*)"$/`

### When I fill in the checkout email with "guest@example.com"

Fill in the contact email of the checkout (the address the order's mail goes to).

```gherkin
When I fill in the checkout email with "guest@example.com"
When we fill in the checkout email with "gina.guest@example.com"
And I fill in the checkout email with "not-an-email"
When I fill in the checkout email with "customer@example.com"
And we fill in the checkout email with "guest@example.com"
```

Pattern: `/^(I |we )*fill in the checkout email with "([^"]*)"$/`

### When I fill in the shipping address:

Fill in the shipping address, or the billing address, of the checkout from a table of fields (the labels the checkout shows) and values. A saved address is opened with its "Edit" button first; for the billing address, "Use same address for billing" is unticked first. Menus (Country/Region, State) take the label of an option.

```gherkin
When I fill in the shipping address:
When we fill in the shipping address:
And I fill in the billing address:
When I fill in the billing address:
And we fill in the shipping address:
```

Pattern: `/^(I |we )*fill in the (shipping|billing) address:$/`

### When I choose the "Flat rate" shipping method

Choose a shipping method of the checkout, by the start of its label (the label carries its cost: "Flat rate $5.00").

```gherkin
When I choose the "Flat rate" shipping method
When we choose the "Flat rate" shipping method
And I choose the "Flat rate $5.00" shipping method
When I choose the "Free shipping" shipping method
And we choose the "Local pickup" shipping method
```

Pattern: `/^(I |we )*choose the "([^"]*)" shipping method$/`

### When I choose the "Check payments" payment method

Choose a payment method of the checkout, by its label ("Direct bank transfer", "Check payments", "Cash on delivery").

```gherkin
When I choose the "Check payments" payment method
When we choose the "Cash on delivery" payment method
And I choose the "Direct bank transfer" payment method
When I choose the "Cash on delivery" payment method
And we choose the "Check payments" payment method
```

Pattern: `/^(I |we )*choose the "([^"]*)" payment method$/`

### When I place the order

Place the order with the "Place Order" button. The step waits for the store's answer: the order received page (the order is then the scenario's "last placed order"), or the checkout again with the reasons it refused (the errors under the fields, an error message), which the next steps assert.

```gherkin
When I place the order
When we place the order
And I place the order
When I place the order
And we place the order
```

Pattern: `/^(I |we )*place the order$/`

### Then I should see the order confirmation

Assert the page is the order received page the store shows once an order is placed ("Order received", "Thank you. Your order has been received."), and remember the order it shows as the scenario's last placed order.

```gherkin
Then I should see the order confirmation
And we should see the order confirmation
Then I should see the order confirmation
Then we should see the order confirmation
And I should see the order confirmation
```

Pattern: `/^(I |we )*should see the order confirmation$/`

### Then the order total should be "$23.00"

Assert a line of the summary of the order received page: the order's total, the email it goes to, or its payment method.

```gherkin
Then the order total should be "$23.00"
And the order email should be "guest@example.com"
Then the order payment method should be "Check payments"
And the order payment method should be "Cash on delivery"
Then the order total should be "$45.50"
```

Pattern: `/^the order (total|email|payment method) should be "([^"]*)"$/`

### Then I should see the field error "Please enter a valid email address"

Assert an error the store shows under a field (the checkout's fields, the coupon field), by its text and, with "for", by the label of its field. A part of the text is enough.

```gherkin
Then I should see the field error "Please enter a valid email address"
And I should see the field error "Please enter a valid first name" for "First name"
Then we should see the field error "cannot be applied because it does not exist" for "Enter code"
Then I should not see the field error "Please enter a valid email address"
And I should see the field error "Please enter a valid zip code" for "ZIP Code"
```

Pattern: `/^(I |we )*should( not)* see the field error "([^"]*)"(?: for "([^"]*)")?$/`

### Then an email with the subject "order has been received" should be sent to "guest@example.com"

Assert the shop sent an e-mail whose subject holds a text to an address (a handle of the users registry stands for its address) since the scenario began; the step waits for it to arrive.

```gherkin
Then an email with the subject "order has been received" should be sent to "guest@example.com"
And an email with the subject "New order" should be sent to "shop_manager"
Then an email with the subject "is on its way" should be sent to "customer"
And an email with the subject "has been received" should be sent to "customer"
Then an email with the subject "New order #" should be sent to "shop_manager@example.com"
```

Pattern: `/^an email with the subject "([^"]*)" should be sent to "([^"]*)"$/`

### Then no email should be sent to "customer"

Assert the shop sent no e-mail to an address since the scenario began. When the scenario placed an order, the step first waits for the shop to send that order's mail (the e-mail that names the order is in the mailbox, and the mail holds still), because the shop sends it, and an account's mail when the checkout makes an account, in the request that places the order. Without an order it reads the mailbox at once.

```gherkin
Then no email should be sent to "customer"
And no email should be sent to "guest@example.com"
Then no email should be sent to "shop_manager"
But no email should be sent to "customer"
Then no email should be sent to "nobody@example.com"
```

Pattern: `/^no email should be sent to "([^"]*)"$/`

### Then the email with the subject "order has been received" to "guest@example.com" should contain "Beanie"

Assert an e-mail whose subject holds a text, to an address, holds a text in its body (its text version, or its HTML without the markup).

```gherkin
Then the email with the subject "order has been received" to "guest@example.com" should contain "Beanie"
And the email with the subject "New order" to "shop_manager" should contain "Cash on delivery"
Then the email with the subject "is on its way" to "customer" should contain "We have finished processing your order"
And the email with the subject "has been received" to "customer" should contain "Casey"
Then the email with the subject "New order" to "shop_manager" should contain "Gina Guest"
```

Pattern: `/^the email with the subject "([^"]*)" to "([^"]*)" should contain "([^"]*)"$/`

### Then the email with the subject "order has been received" to "guest@example.com" should be about the last placed order

Assert an e-mail whose subject holds a text, to an address, is about the order the scenario placed last: its subject or its body names the order's number ("Order #59", "[Order #59]", "New order #59").

```gherkin
Then the email with the subject "order has been received" to "guest@example.com" should be about the last placed order
And the email with the subject "New order" to "shop_manager" should be about the last placed order
Then the email with the subject "is on its way" to "customer" should be about the last placed order
And the email with the subject "has been received" to "customer" should be about the last placed order
Then the email with the subject "New order" to "shop_manager@example.com" should be about the last placed order
```

Pattern: `/^the email with the subject "([^"]*)" to "([^"]*)" should be about the last placed order$/`

### When I choose "Blue" for the product option "Color"

Choose a value of an option of a variable product, by the labels a person reads; once every option has a value the step waits for the variation the store finds for them (or its answer that none matches).

```gherkin
When I choose "Blue" for the product option "Color"
And I choose "Yes" for the product option "Logo"
When we choose "Large" for the product option "Size"
And I choose "Red" for the product option "color"
When we choose "No" for the product option "Logo"
```

Pattern: `/^(I |we )*choose "([^"]*)" for the product option "([^"]*)"$/`

### Then the product option "Color" should be "Blue"

Assert the value an option of a variable product has, by the label the menu shows.

```gherkin
Then the product option "Color" should be "Blue"
And the product option "Logo" should be "Yes"
Then the product option "Size" should be "Large"
Then the product option "color" should be "Red"
And the product option "Logo" should be "Choose an option"
```

Pattern: `/^the product option "([^"]*)" should be "([^"]*)"$/`

### When I set the product quantity to 2

Set how many of the product to add to the cart, in the quantity field of the product page.

```gherkin
When I set the product quantity to 2
When we set the product quantity to 3
And I set the product quantity to 1
When I set the product quantity to 5
And we set the product quantity to 2
```

Pattern: `/^(I |we )*set the product quantity to (\d+)$/`

### When I add the product to the cart

Add the product of the page to the cart, with its add-to-cart button; the step waits for the page that comes back with the store's message, and fails with the store's answer when it refuses (an option not chosen).

```gherkin
When I add the product to the cart
When we add the product to the cart
And I add the product to the cart
Then I add the product to the cart
And we add the product to the cart
```

Pattern: `/^(I |we )*add the product to the cart$/`

### Then adding the product to the cart should be refused with "Please select some product options"

Assert that the store refuses to add the product of the page to the cart, and says why (its alert, or its error message), a part of the text being enough. The step presses the add-to-cart button itself.

```gherkin
Then adding the product to the cart should be refused with "Please select some product options"
Then adding the product to the cart should be refused with "select some product options"
And adding the product to the cart should be refused with "Please select some product options before adding this product to your cart."
Then adding the product to the cart should be refused with "product options"
And adding the product to the cart should be refused with "Please select"
```

Pattern: `/^adding the product to the cart should be refused with "([^"]*)"$/`

### Then the product price should be "$45.00"

Assert the price the product page shows: the chosen variation's price once the options choose one, else the product's (its sale price when it is on sale; a range as "$15.00 – $20.00").

```gherkin
Then the product price should be "$45.00"
And the product price should be "$18.00"
Then the product price should be "$42.00 – $45.00"
Then the product price should be "$15.00 - $20.00"
And the product price should be "$20.00"
```

Pattern: `/^the product price should be "([^"]*)"$/`

### Then the product should be on sale

Assert whether the product of the page is on sale: the store's sale badge ("Sale!") next to the product.

```gherkin
Then the product should be on sale
And the product should be on sale
Then the product should not be on sale
But the product should not be on sale
Then the product should be on sale
```

Pattern: `/^the product should( not)* be on sale$/`

### When I open the "Additional information" product tab

Open a tab under the product, by its name ("Description", "Additional information", "Reviews (0)"; the count of the reviews may be left out).

```gherkin
When I open the "Additional information" product tab
When we open the "Description" product tab
And I open the "Reviews" product tab
When I open the "Reviews (0)" product tab
And we open the "Additional information" product tab
```

Pattern: `/^(I |we )*open the "([^"]*)" product tab$/`

### Given I am on the shop

Open a page of the store: the shop (the product list), the cart or the checkout. The addresses are the ones the store makes on its install (/shop/, /cart/, /checkout/); `worldParameters.storePages` names others.

```gherkin
Given I am on the shop
When I go to the cart
Given we are on the checkout
And I go to the shop
When we go to the checkout
```

Pattern: `/^(?:(?:I am |we are )+on|(?:I |we )*go to) the (shop|cart|checkout)$/`

### Then the product list should have 16 products

Assert how many products the product list of the page shows (on this page of the list).

```gherkin
Then the product list should have 16 products
And the product list should have 1 product
Then the product list should have 5 products
Then the product list should have 0 products
And the product list should have 3 products
```

Pattern: `/^the product list should have (\d+) products?$/`

### Then the result count should be "Showing 1–16 of 17 results"

Assert the result count the store prints above the product list ("Showing 1–16 of 17 results"). A hyphen and the dash the store prints are the same.

```gherkin
Then the result count should be "Showing 1–16 of 17 results"
And the result count should be "Showing all 3 results"
Then the result count should be "Showing 17–17 of 17 results"
Then the result count should be "Showing the single result"
And the result count should be "Showing 1-16 of 17 results"
```

Pattern: `/^the result count should be "([^"]*)"$/`

### Then I should see the product "Beanie" in the product list

Assert a product is (or is not) in the product list of the page, by the name its title shows.

```gherkin
Then I should see the product "Beanie" in the product list
And we should see the product "Hoodie" in the product list
Then I should not see the product "Hoodie with Pocket" in the product list
And I should see the product "Cap" in the product list
But we should not see the product "Album" in the product list
```

Pattern: `/^(I |we )*should( not)* see the product "([^"]*)" in the product list$/`

### When I open the product "Hoodie" from the product list

Open a product from the product list, by the name its title link shows, as a person clicks it; the step waits for the product's own page.

```gherkin
When I open the product "Hoodie" from the product list
When we open the product "Beanie" from the product list
And I open the product "V-Neck T-Shirt" from the product list
When I open the product "Album" from the product list
And we open the product "Cap" from the product list
```

Pattern: `/^(I |we )*open the product "([^"]*)" from the product list$/`

### When I sort the product list by "Sort by price: low to high"

Sort the product list by an option of its sorting menu, by the label the menu shows ("Sort by price: low to high", "Sort by latest", "Default sorting"); the step waits until the list is loaded in that order.

```gherkin
When I sort the product list by "Sort by price: low to high"
When we sort the product list by "Sort by price: high to low"
And I sort the product list by "Sort by latest"
When I sort the product list by "Default sorting"
And we sort the product list by "Sort by popularity"
```

Pattern: `/^(I |we )*sort the product list by "([^"]*)"$/`

### Then the product list should be ordered by price ascending

Assert the order of the product list: by the price each product shows (the sale price of a product on sale), or by name. A range of prices counts as the store sorts it: by its lowest price going up, by its highest going down; a product that shows no price (a group) is left out.

```gherkin
Then the product list should be ordered by price ascending
Then the product list should be ordered by price descending
And the product list should be ordered by name ascending
Then the product list should be ordered by name descending
And the product list should be ordered by price ascending
```

Pattern: `/^the product list should be ordered by (price|name) (ascending|descending)$/`

### When I go to the next page of the product list

Go to another page of the product list with its pagination, as a person clicks it.

```gherkin
When I go to the next page of the product list
When we go to the previous page of the product list
And I go to page 2 of the product list
When I go to page 1 of the product list
And we go to the next page of the product list
```

Pattern: `/^(I |we )*go to (?:the (next|previous) page|page (\d+)) of the product list$/`

### Then the product list should be on page 2

Assert the page of the product list the browser shows.

```gherkin
Then the product list should be on page 2
And the product list should be on page 1
Then the product list should be on page 1
Then the product list should be on page 2
And the product list should be on page 3
```

Pattern: `/^the product list should be on page (\d+)$/`

### When I add "Beanie" to the cart from the product list

Add a product to the cart with the "Add to cart" button it has in the product list (a simple product), without leaving the list; the step waits until the store counted it ("1 in cart").

```gherkin
When I add "Beanie" to the cart from the product list
When we add "Cap" to the cart from the product list
And I add "Album" to the cart from the product list
When I add "Polo" to the cart from the product list
And we add "Belt" to the cart from the product list
```

Pattern: `/^(I |we )*add "([^"]*)" to the cart from the product list$/`

### When I open the category "Hoodies"

Open a product category, by its name, as a person does: the category link the page shows (the breadcrumbs, a product's categories, a list of categories); without one, the category's address from the store's API.

```gherkin
When I open the category "Hoodies"
When we open the category "Accessories"
And I open the category "Tshirts"
When I open the category "Clothing"
And we open the category "Music"
```

Pattern: `/^(I |we )*open the category "([^"]*)"$/`

### Then every product of the product list should be in the category "Hoodies"

Assert that every product of the product list is in a category (by the category's name, as the store shows it).

```gherkin
Then every product of the product list should be in the category "Hoodies"
And every product of the product list should be in the category "Accessories"
Then every product of the product list should be in the category "Tshirts"
Then every product of the product list should be in the category "Music"
And every product of the product list should be in the category "Clothing"
```

Pattern: `/^every product of the product list should be in the category "([^"]*)"$/`

### When I search the store for "hoodie"

Search the store's products for a text, the way the store's product search sends it (the search of the products only, not of the posts and pages), so it works whether or not the theme shows a search box; the results are the product list of the page. A search with one match takes the visitor to that product's page, as the store does.

```gherkin
When I search the store for "hoodie"
When we search the store for "beanie"
And I search the store for "no such product of the suite"
When I search the store for "logo"
And we search the store for "pocket"
```

Pattern: `/^(I |we )*search the store for "([^"]*)"$/`

### Then the breadcrumbs should be "Home / Shop"

Assert the breadcrumbs of the page: their parts, separated by " / " (or " > "), as the page shows them.

```gherkin
Then the breadcrumbs should be "Home / Shop"
And the breadcrumbs should be "Home / Hoodies / Hoodie"
Then the breadcrumbs should be "Home / Hoodies"
Then the breadcrumbs should be "Home > Accessories > Beanie"
And the breadcrumbs should be "Home / Accessories"
```

Pattern: `/^the breadcrumbs should be "([^"]*)"$/`

### Then I should see the success message "“Hoodie” has been added to your cart."

Assert a message of the store, by its kind and its text: the notice of an added product, a refused coupon, a saved address, a store error. The text is matched as a part of the message, and the link a message carries ("View cart") is left out.

```gherkin
Then I should see the success message "“Hoodie” has been added to your cart."
And I should see the error message "Please select some product options"
Then we should see the info message "has been applied to your cart."
Then I should not see the error message "cannot be applied"
And I should see the success message "Address changed successfully."
```

Pattern: `/^(I |we )*should( not)* see the (success|error|warning|info) message "([^"]*)"$/`

### Then I should not see the coming soon page

Assert whether the page is the store's "coming soon" page, which a new store shows its visitors until it is launched (the "Site visibility" setting of the store).

```gherkin
Then I should not see the coming soon page
And we should not see the coming soon page
Then I should see the coming soon page
Then we should see the coming soon page
But I should not see the coming soon page
```

Pattern: `/^(I |we )*should( not)* see the coming soon page$/`
