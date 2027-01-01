# @webship-js/spree-commerce-steps

> Source: @webship-js/spree-commerce-steps 2.0.0 (npm, MIT), https://github.com/webship/spree-commerce-steps. Generated 2027-01-01 by scripts/refresh-knowledge.sh.

## Contents

- Then the order list should show the order I placed
- When I open the order I placed in the dashboard
- Then the order should show the item "Electric Kettle 1.7L"
- Then the order should show the customer "webship-test-guest@example.com"
- When I start a new product
- When I set the price of the "Default" variant to "12.50"
- Then the price of the "Default" variant should be "12.50"
- When I create the product
- When I save the product
- When I set the product status to "Active"
- Then the product status should be "Draft"
- When I delete the product
- When I open the product "webship-test-kettle" in the dashboard
- Then the product list should show "webship-test-kettle"
- Given I log in to the dashboard as "administrator"
- Given I am logged in to the dashboard as "administrator"
- When I log in to the dashboard as "administrator" with the password "not-the-password"
- Then the dashboard login should be refused with "Invalid email or password"
- When I log out of the dashboard
- Then I should be logged in to the dashboard
- When I open the "Products" section of the dashboard
- Then the dashboard page heading should be "Products"
- Then I should see the dashboard notice "Product created"
- When I open the storefront
- Then the catalogue should show the product "Electric Kettle 1.7L"
- When I open the product "Electric Kettle 1.7L" in the storefront
- When I add the product to the cart
- Then the cart should show "Electric Kettle 1.7L"
- When I go to the checkout
- When I fill in the checkout with:
- When I choose the shipping method "Standard"
- When I place the order
- Then the order should be placed

Cucumber step definitions for the open-source shop Spree Commerce, a pack for webship-js (Playwright and Cucumber): signing in and out of the admin dashboard, its sections and notices, products made, priced, edited and deleted, a guest browsing the storefront, adding to the cart and checking out, and the order seen in the dashboard, all waited on through the apps' own signals. What a scenario makes is removed at its end.

- Install: `npm install --save-dev @webship-js/spree-commerce-steps`
- npm: https://www.npmjs.com/package/@webship-js/spree-commerce-steps
- Source: https://github.com/webship/spree-commerce-steps
- Docs: https://webship.co/docs/webship-js/2.0.x
- Load it: add `'node_modules/@webship-js/spree-commerce-steps/tests/step-definitions/*.steps.js'` to `require` in cucumber.js, after the webship-js steps (the pack's README has the details).

## Steps (33)

### Then the order list should show the order I placed

The orders page of the dashboard lists an order by its number (the order this scenario placed, or one the step names), or lists none of that number: the step searches the list for it.

```gherkin
Then the order list should show the order I placed
Then the order list should show the order "#R1001"
And the order list should not show the order "#R9999"
Then the order list should show the order "R1002"
And the order list should show the order I placed
```

Pattern: `/^the order list should( not)* show the order (?:I placed|"([^"]*)")$/`

### When I open the order I placed in the dashboard

Open an order of the dashboard (the order this scenario placed, or one the step names by its number): from the orders page, search for it and follow its link.

```gherkin
When I open the order I placed in the dashboard
When I open the order "#R1001" in the dashboard
And we open the order I placed in the dashboard
When open the order "R1002" in the dashboard
Given I open the order I placed in the dashboard
```

Pattern: `/^(?:I |we )*open the order (?:I placed|"([^"]*)") in the dashboard$/`

### Then the order should show the item "Electric Kettle 1.7L"

The order open in the dashboard lists an item by its product's name (the item's link starts with it; its options follow), or lists none of that name.

```gherkin
Then the order should show the item "Electric Kettle 1.7L"
Then the order should not show the item "2-Slice Toaster"
And the order should show the item "2-Slice Toaster"
Then the order should show the item "Drip Coffee Maker 1.5L"
And the order should not show the item "Electric Kettle 1.7L"
```

Pattern: `/^the order should( not)* show the item "([^"]*)"$/`

### Then the order should show the customer "webship-test-guest@example.com"

The order open in the dashboard names its customer by email address, whole (or does not).

```gherkin
Then the order should show the customer "webship-test-guest@example.com"
Then the order should not show the customer "spree@example.com"
And the order should show the customer "spree@example.com"
Then the order should show the customer "webship-test-guest@example.com"
And the order should not show the customer "nobody@example.com"
```

Pattern: `/^the order should( not)* show the customer "([^"]*)"$/`

### When I start a new product

Start a new product: from the products page of the dashboard, press "Add product" and wait for its form.

```gherkin
When I start a new product
And we start a new product
Given I start a new product
When start a new product
Then I start a new product
```

Pattern: `/^(?:I |we )*start a new product$/`

### When I set the price of the "Default" variant to "12.50"

Set the price of a variant in the "Prices" grid of a product's page, as a person does: select its cell and type the amount, then leave the cell. "Default" is the variant of a product without options.

```gherkin
When I set the price of the "Default" variant to "12.50"
And I set the price of the "Default" variant to "19.99"
When we set the price of the "Default" variant to "5"
And set the price of the "Default" variant to "100.00"
When I set the price of the "Default" variant to "0.99"
```

Pattern: `/^(?:I |we )*set the price of the "([^"]*)" variant to "([^"]*)"$/`

### Then the price of the "Default" variant should be "12.50"

The price a variant shows in the "Prices" grid of the product's page, as an amount (12.5 equals "12.50").

```gherkin
Then the price of the "Default" variant should be "12.50"
And the price of the "Default" variant should be "19.99"
Then the price of the "Default" variant should not be "0.00"
Then the price of the "Default" variant should be "5"
And the price of the "Default" variant should not be "12.50"
```

Pattern: `/^the price of the "([^"]*)" variant should( not)* be "([^"]*)"$/`

### When I create the product

Create the product of the form open now ("Create product"): the page becomes the product's page and the dashboard says "Product created".

```gherkin
When I create the product
And we create the product
Then I create the product
When create the product
And I create the product
```

Pattern: `/^(?:I |we )*create the product$/`

### When I save the product

Save the changes of the product open now ("Save product"): the dashboard says "Product saved".

```gherkin
When I save the product
And we save the product
Then I save the product
When save the product
And I save the product
```

Pattern: `/^(?:I |we )*save the product$/`

### When I set the product status to "Active"

Choose the status of the product open now in its "Status" list ("Draft", "Active", "Archived"). Saving it is the next step.

```gherkin
When I set the product status to "Active"
And I set the product status to "Draft"
When we set the product status to "Archived"
And set the product status to "Active"
When I set the product status to "Draft"
```

Pattern: `/^(?:I |we )*set the product status to "([^"]*)"$/`

### Then the product status should be "Draft"

The status the "Status" list of the product open now shows.

```gherkin
Then the product status should be "Draft"
Then the product status should be "Active"
And the product status should not be "Archived"
Then the product status should not be "Draft"
And the product status should be "Active"
```

Pattern: `/^the product status should( not)* be "([^"]*)"$/`

### When I delete the product

Delete the product open now, as a person does: "More actions", "Delete product", then confirm in the dialog. The dashboard says "Product deleted" and goes back to the products.

```gherkin
When I delete the product
And we delete the product
Then I delete the product
When delete the product
And I delete the product
```

Pattern: `/^(?:I |we )*delete the product$/`

### When I open the product "webship-test-kettle" in the dashboard

Open a product of the dashboard by its name, whole: from the products page, search for it and follow its link.

```gherkin
When I open the product "webship-test-kettle" in the dashboard
And I open the product "Electric Kettle 1.7L" in the dashboard
When we open the product "webship-test-lamp" in the dashboard
And open the product "webship-test-kettle" in the dashboard
Given I open the product "Electric Kettle 1.7L" in the dashboard
```

Pattern: `/^(?:I |we )*open the product "([^"]*)" in the dashboard$/`

### Then the product list should show "webship-test-kettle"

The products page of the dashboard lists a product by its name, whole (or lists none of that name): the step searches the list for it.

```gherkin
Then the product list should show "webship-test-kettle"
Then the product list should not show "webship-test-kettle"
And the product list should show "Electric Kettle 1.7L"
Then the product list should not show "webship-test-lamp"
And the product list should show "webship-test-lamp"
```

Pattern: `/^the product list should( not)* show "([^"]*)"$/`

### Given I log in to the dashboard as "administrator"

Sign in to the admin dashboard through its sign-in form as an account of worldParameters.users, by its handle, and prove the session from the account menu of the page.

```gherkin
Given I log in to the dashboard as "administrator"
When I log in to the dashboard as "administrator"
And we log in to the dashboard as "administrator"
Given log in to the dashboard as "administrator"
When we log in to the dashboard as "administrator"
```

Pattern: `/^(?:I |we )*log in to the dashboard as "([^"]*)"$/`

### Given I am logged in to the dashboard as "administrator"

A session of the admin dashboard of an account of worldParameters.users, opened through the sign-in form, as the first step of a scenario (each scenario starts with a browser of its own). The account menu proves it.

```gherkin
Given I am logged in to the dashboard as "administrator"
Given we are logged in to the dashboard as "administrator"
And I am logged in to the dashboard as "administrator"
Given am logged in to the dashboard as "administrator"
Given I am logged in to the dashboard as "administrator"
```

Pattern: `/^(?:I |we )*(?:am|are) logged in to the dashboard as "([^"]*)"$/`

### When I log in to the dashboard as "administrator" with the password "not-the-password"

Send the dashboard's sign-in form with an account's email address (its handle in worldParameters.users, or an address) and a password the step gives, to see the form refuse it. The next step checks what the form says.

```gherkin
When I log in to the dashboard as "administrator" with the password "not-the-password"
When I log in to the dashboard as "nobody@example.com" with the password "x"
And we log in to the dashboard as "administrator" with the password "wrong"
When log in to the dashboard as "administrator" with the password "123"
When I log in to the dashboard as "administrator" with the password ""
```

Pattern: `/^(?:I |we )*log in to the dashboard as "([^"]*)" with the password "([^"]*)"$/`

### Then the dashboard login should be refused with "Invalid email or password"

The dashboard's sign-in form refused the sign-in: the page stays on the form and says the text, whole or in part.

```gherkin
Then the dashboard login should be refused with "Invalid email or password"
Then the dashboard login should be refused with "Invalid email"
And the dashboard login should be refused with "Invalid email or password"
Then the dashboard login should be refused with "password"
Then the dashboard login should be refused with "Invalid"
```

Pattern: `/^the dashboard login should be refused with "([^"]*)"$/`

### When I log out of the dashboard

Log out of the dashboard through its account menu ("Log out"), and prove the session ended: the page shows the sign-in form.

```gherkin
When I log out of the dashboard
And we log out of the dashboard
Then I log out of the dashboard
When log out of the dashboard
Given I log out of the dashboard
```

Pattern: `/^(?:I |we )*log out of the dashboard$/`

### Then I should be logged in to the dashboard

Who is signed in to the dashboard: an open session (its account menu shows) or none (the page shows the sign-in form). Opens the dashboard first when the page is elsewhere.

```gherkin
Then I should be logged in to the dashboard
Then I should not be logged in to the dashboard
And we should be logged in to the dashboard
Then should not be logged in to the dashboard
And I should not be logged in to the dashboard
```

Pattern: `/^(?:I |we )*should( not)* be logged in to the dashboard$/`

### When I open the "Products" section of the dashboard

Open a section of the dashboard from its sidebar, by the link's name ("Products", "Orders", "Customers"), and wait for its page heading.

```gherkin
When I open the "Products" section of the dashboard
When I open the "Orders" section of the dashboard
And we open the "Customers" section of the dashboard
When open the "Promotions" section of the dashboard
Given I open the "Products" section of the dashboard
```

Pattern: `/^(?:I |we )*open the "([^"]*)" section of the dashboard$/`

### Then the dashboard page heading should be "Products"

The heading of the dashboard page open now, whole (or not).

```gherkin
Then the dashboard page heading should be "Products"
Then the dashboard page heading should be "Orders"
And the dashboard page heading should be "New product"
Then the dashboard page heading should not be "Orders"
And the dashboard page heading should be "webship-test-kettle"
```

Pattern: `/^the dashboard page heading should( not)* be "([^"]*)"$/`

### Then I should see the dashboard notice "Product created"

A notice of the dashboard (a status message of its "Notifications" region, such as "Product created"), whole.

```gherkin
Then I should see the dashboard notice "Product created"
Then I should see the dashboard notice "Product saved"
And I should see the dashboard notice "Product deleted"
Then we should see the dashboard notice "Product created"
Then should see the dashboard notice "Product saved"
```

Pattern: `/^(?:I |we )*should see the dashboard notice "([^"]*)"$/`

### When I open the storefront

Open a page of the storefront as a visitor, by its path under the country and language of worldParameters.shop ("products" opens /us/en/products; "" the home page).

```gherkin
When I open the storefront
Given I open the storefront page "products"
When we open the storefront page "c/kitchen"
And open the storefront
When I open the storefront page "collections"
```

Pattern: `/^(?:I |we )*open the storefront(?: page "([^"]*)")?$/`

### Then the catalogue should show the product "Electric Kettle 1.7L"

The catalogue page open now lists a product by its name, whole (or lists none of that name).

```gherkin
Then the catalogue should show the product "Electric Kettle 1.7L"
Then the catalogue should not show the product "webship-test-kettle"
And the catalogue should show the product "2-Slice Toaster"
Then the catalogue should show the product "Drip Coffee Maker 1.5L"
And the catalogue should not show the product "No such thing"
```

Pattern: `/^the catalogue should( not)* show the product "([^"]*)"$/`

### When I open the product "Electric Kettle 1.7L" in the storefront

Open a product's page from the catalogue page open now, by its name, whole, and wait for its heading.

```gherkin
When I open the product "Electric Kettle 1.7L" in the storefront
And I open the product "2-Slice Toaster" in the storefront
When we open the product "Drip Coffee Maker 1.5L" in the storefront
And open the product "Electric Kettle 1.7L" in the storefront
Given I open the product "4-Slice Toaster" in the storefront
```

Pattern: `/^(?:I |we )*open the product "([^"]*)" in the storefront$/`

### When I add the product to the cart

Add the product open now to the cart ("Add to Cart"), and wait for the cart to open with it: the cart dialog and its "Checkout" link.

```gherkin
When I add the product to the cart
And we add the product to the cart
Then I add the product to the cart
When add the product to the cart
And I add the product to the cart
```

Pattern: `/^(?:I |we )*add the product to the cart$/`

### Then the cart should show "Electric Kettle 1.7L"

The cart dialog lists a product by its name, whole (or lists none of that name). The cart opens first when it is closed.

```gherkin
Then the cart should show "Electric Kettle 1.7L"
Then the cart should not show "2-Slice Toaster"
And the cart should show "2-Slice Toaster"
Then the cart should show "Drip Coffee Maker 1.5L"
And the cart should not show "Electric Kettle 1.7L"
```

Pattern: `/^the cart should( not)* show "([^"]*)"$/`

### When I go to the checkout

Go to the checkout from the open cart ("Checkout"), and wait for its contact and delivery form.

```gherkin
When I go to the checkout
And we go to the checkout
Then I go to the checkout
When go to the checkout
And I go to the checkout
```

Pattern: `/^(?:I |we )*go to the checkout$/`

### When I fill in the checkout with:

Fill the contact and delivery form of the checkout from a table of field labels and values, the way a person does: the lists ("Country", "State / Province") by the option shown, the boxes by typing. The country is chosen first, since the list of states follows it. The checkout saves the address when the form is left, and then shows its shipping methods.

```gherkin
When I fill in the checkout with:
And I fill in the checkout with:
When we fill in the checkout with:
And fill in the checkout with:
When I fill in the checkout with:
```

Pattern: `/^(?:I |we )*fill in the checkout with:$/`

### When I choose the shipping method "Standard"

Choose a shipping or a payment method of the checkout by its name ("Standard", "Express", "Check"): the radio button of the "Shipping method" or "Payment" group whose name starts with it.

```gherkin
When I choose the shipping method "Standard"
And I choose the shipping method "Express"
When I choose the payment method "Check"
And we choose the shipping method "Store Pickup"
When choose the payment method "Check"
```

Pattern: `/^(?:I |we )*choose the (shipping|payment) method "([^"]*)"$/`

### When I place the order

Agree to the shop's policies ("I agree to the Privacy Policy and Terms of Service") and press "Place Order", then wait for the page of the order placed and remember its number ("R1003") for the steps that look for it in the dashboard.

```gherkin
When I place the order
And we place the order
Then I place the order
When place the order
And I place the order
```

Pattern: `/^(?:I |we )*place the order$/`

### Then the order should be placed

The page of the order just placed: it names the order and thanks the shopper, and lists a product by its name.

```gherkin
Then the order should be placed
Then the order should be placed with "Electric Kettle 1.7L"
And the order should be placed with "2-Slice Toaster"
Then the order should be placed
And the order should be placed with "Drip Coffee Maker 1.5L"
```

Pattern: `/^the order should be placed(?: with "([^"]*)")?$/`
