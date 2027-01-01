# @webship-js/shopify-steps

> Source: @webship-js/shopify-steps 2.0.3 (npm, MIT), https://github.com/webship/shopify-steps. Generated 2027-01-01 by scripts/refresh-knowledge.sh.

## Contents

- When I open the cart drawer
- When I close the cart drawer
- Then the cart drawer should be open
- Then the cart drawer should list "Wool Beanie"
- Then the cart drawer should be empty
- When I go to the cart page
- Then I should be on the cart page
- When I change the quantity of "Wool Beanie" to 2 in the cart
- When I remove "Wool Beanie" from the cart
- When I write the cart note "Gift wrap, please"
- Then the cart should be empty
- Then the cart should hold 2 items
- Then the cart should contain "Wool Beanie"
- Then the cart should contain 2 of "Wool Beanie"
- Then the cart total should be "$48.00"
- Then the cart count should be 2
- Given the cart holds 2 of the product "wool-beanie"
- When I check out
- Then I should be on the checkout
- Then the cart note should be "Gift wrap, please"
- When I filter the products by "In stock" under "Availability"
- When I remove the "In stock" filter
- When I clear all filters
- Then the products should be filtered by "In stock" under "Availability"
- When I filter the products by price from 10 to 30
- Then the price filter should be from 10 to 30
- When I sort the products by "Price, low to high"
- Then the products should be sorted by "Price, low to high"
- Then the product list should include "Canvas Tote"
- Then the product list should show 6 products
- Then the product list should show these products in order:
- When I go to page 2 of the product list
- When I go to the next page of the product list
- Then the product list should be on page 2
- Then I should see the newsletter form
- Then the newsletter email field should be required
- When I sign up for the newsletter with "not-an-email"
- Then the newsletter sign-up should be refused
- Then I should see the store password page
- When I enter the store with the password "webship-demo"
- Then the store password should be refused
- Then I should be in the store
- When I choose "Canada" as the country
- Then the store country should be "Canada"
- Then the store language should be "Français"
- Then the store currency should be "CAD"
- Then the country selector should list "Canada"
- Then the country selector should show the current country
- Then I should see the cookie banner
- When I accept the cookies
- When I open the cookie preferences
- When I allow the "Analytics" cookies
- When I save the cookie preferences
- Then the tracking consent for "analytics" should be "yes"
- Then the visitor's tracking consent should be decided
- When I choose "Navy" for "Color"
- Then "Navy" should be chosen for "Color"
- Then the selected variant should be "S/M / Navy"
- Then the selected variant should be available
- When I set the quantity to 3
- When I increase the quantity
- Then the quantity should be 3
- When I add the product to the cart
- Then the product should be sold out
- Then I should be able to add the product to the cart
- Then adding to the cart should be refused
- Then I should see the dynamic checkout button
- When I press the dynamic checkout button
- Then the product price should be "$24.00"
- When I type "tote" in the search box
- Then the search suggestions should be shown
- Then the search suggestions should list "Canvas Tote"
- When I choose the search suggestion "Canvas Tote"
- When I close the search suggestions
- When I search the store for "tote"
- Then the page should be a storefront page
- Then the page should belong to the store "webship-demo-store.example"
- Then the page type should be "product"
- Then the store should use the theme "Webship demo"
- When I close any pop-ups
- Then no pop-up should cover the page

Cucumber step definitions for online stores built on Shopify, a plugin for webship-js (Playwright and Cucumber): the collection page (filters and sort), the product page (variant picker, quantity, add to cart, sold out, the dynamic checkout button), the cart drawer and the cart page (quantity, remove, the note), predictive search, the country and language selectors, the newsletter form, the cookie banner and the store password page. Steps find a theme's parts by role, label and heading, and wait on the store's own requests. With a demo store that stands in for the platform, and read-only checks on real public stores.

- Install: `npm install --save-dev @webship-js/shopify-steps`
- npm: https://www.npmjs.com/package/@webship-js/shopify-steps
- Source: https://github.com/webship/shopify-steps
- Docs: https://webship.co/docs/webship-js/2.0.x
- Load it: add `'node_modules/@webship-js/shopify-steps/tests/step-definitions/*.steps.js'` to `require` in cucumber.js, after the webship-js steps (the pack's README has the details).

## Steps (81)

### When I open the cart drawer

Opens the cart drawer with the cart button of the header (the link or button named as the cart, or leading to the cart page), and waits until the drawer is shown and has stopped moving.

```gherkin
When I open the cart drawer
And I open the cart drawer
When we open the cart drawer
When open the cart drawer
Then I open the cart drawer
```

Pattern: `/^(?:I |we )?open the cart drawer$/`

### When I close the cart drawer

Closes the open cart drawer with its close button (or Escape) and waits until it is gone.

```gherkin
When I close the cart drawer
And I close the cart drawer
When we close the cart drawer
When close the cart drawer
Then I close the cart drawer
```

Pattern: `/^(?:I |we )?close the cart drawer$/`

### Then the cart drawer should be open

The cart drawer is open (shown and done moving) or closed.

```gherkin
Then the cart drawer should be open
Then the cart drawer should be closed
And the cart drawer should be open
But the cart drawer should be closed
* the cart drawer should be open
```

Pattern: `/^the cart drawer should be (open|closed)$/`

### Then the cart drawer should list "Wool Beanie"

The open cart drawer does (or does not) list a product, by its title.

```gherkin
Then the cart drawer should list "Wool Beanie"
And the cart drawer should list "Canvas Tote"
Then the cart drawer should not list "Enamel Mug"
But the cart drawer should not list "Linen Apron"
Then the cart drawer should list "Field Notebook"
```

Pattern: `/^the cart drawer should( not)? list "([^"]*)"$/`

### Then the cart drawer should be empty

The open cart drawer has (or has no) lines.

```gherkin
Then the cart drawer should be empty
And the cart drawer should be empty
Then the cart drawer should not be empty
But the cart drawer should not be empty
* the cart drawer should be empty
```

Pattern: `/^the cart drawer should( not)? be empty$/`

### When I go to the cart page

Goes to the cart page of the store (its cart route, in the visitor's language and market).

```gherkin
When I go to the cart page
And I go to the cart page
When we go to the cart page
When go to the cart page
Given I go to the cart page
```

Pattern: `/^(?:I |we )?go to the cart page$/`

### Then I should be on the cart page

The page is the cart page of the store.

```gherkin
Then I should be on the cart page
And I should be on the cart page
Then we should be on the cart page
Then I should not be on the cart page
But we should not be on the cart page
```

Pattern: `/^(?:I |we )?should( not)? be on the cart page$/`

### When I change the quantity of "Wool Beanie" to 2 in the cart

Changes the quantity of a line of the cart (in the open cart drawer, or on the cart page) and waits for the store's answer (POST /cart/change or /cart/update) and the cart shown again.

```gherkin
When I change the quantity of "Wool Beanie" to 2 in the cart
When I change the quantity of "Canvas Tote" to 3 in the cart
And I change the quantity of "Enamel Mug" to 1 in the cart
When we change the quantity of "Field Notebook" to 0 in the cart
When change the quantity of "Wool Beanie" to 4 in the cart
```

Pattern: `/^(?:I |we )?change the quantity of "([^"]*)" to (\d+) in the cart$/`

### When I remove "Wool Beanie" from the cart

Removes a line from the cart with its remove button (in the open cart drawer, or on the cart page) and waits until the store no longer holds it.

```gherkin
When I remove "Wool Beanie" from the cart
When I remove "Canvas Tote" from the cart
And I remove "Enamel Mug" from the cart
When we remove "Field Notebook" from the cart
When remove "Brass Pen" from the cart
```

Pattern: `/^(?:I |we )?remove "([^"]*)" from the cart$/`

### When I write the cart note "Gift wrap, please"

Writes the note of the order in the cart's note field (in the open cart drawer, or on the cart page) and waits until the store has kept it (POST /cart/update).

```gherkin
When I write the cart note "Gift wrap, please"
When I write the order note "Leave at the door"
And I write the cart note "No invoice in the box"
When we write the cart note "Call before delivery"
When write the cart note ""
```

Pattern: `/^(?:I |we )?write the (?:cart|order) note "([^"]*)"$/`

### Then the cart should be empty

The store's cart is (or is not) empty (GET /cart.js).

```gherkin
Then the cart should be empty
And the cart should be empty
Then the cart should not be empty
But the cart should not be empty
* the cart should be empty
```

Pattern: `/^the cart should( not)? be empty$/`

### Then the cart should hold 2 items

The store's cart holds that many items in all (the sum of its lines' quantities).

```gherkin
Then the cart should hold 2 items
Then the cart should hold 1 item
And the cart should hold 3 items
Then the cart should hold 0 items
But the cart should hold 5 items
```

Pattern: `/^the cart should hold (\d+) items?$/`

### Then the cart should contain "Wool Beanie"

The store's cart does (or does not) hold a product, by its title.

```gherkin
Then the cart should contain "Wool Beanie"
And the cart should contain "Canvas Tote"
Then the cart should not contain "Enamel Mug"
But the cart should not contain "Linen Apron"
Then the cart should contain "Field Notebook"
```

Pattern: `/^the cart should( not)? contain "([^"]*)"$/`

### Then the cart should contain 2 of "Wool Beanie"

The store's cart holds that many of a product (all its lines of that title together).

```gherkin
Then the cart should contain 2 of "Wool Beanie"
Then the cart should contain 1 of "Canvas Tote"
And the cart should contain 3 of "Enamel Mug"
But the cart should contain 5 of "Canvas Tote"
* the cart should contain 2 of "Field Notebook"
```

Pattern: `/^the cart should contain (\d+) of "([^"]*)"$/`

### Then the cart total should be "$48.00"

The total of the store's cart, in the visitor's currency, is that amount (compared as a number: "$48" and "$48.00" are the same).

```gherkin
Then the cart total should be "$48.00"
Then the cart total should be "$0.00"
And the cart total should be "$56.00"
Then the cart total should be "€44.16 EUR"
But the cart total should be "$16"
```

Pattern: `/^the cart total should be "([^"]*)"$/`

### Then the cart count should be 2

The cart button of the header shows that count (in its name or its badge; no badge is 0).

```gherkin
Then the cart count should be 2
Then the cart count should be 0
And the cart count should be 1
Then the cart count should not be 0
But the cart count should not be 3
```

Pattern: `/^the cart count should( not)? be (\d+)$/`

### Given the cart holds 2 of the product "wool-beanie"

Puts a product in the cart without the product page, through the store's Ajax API (POST /cart/add.js): a number of a product by its handle, and a variant by its title (the first one that can be bought when none is named). Then shows the page again. For a store of your own: never use it on a store that is not yours.

```gherkin
Given the cart holds 2 of the product "wool-beanie"
Given the cart holds 1 of the product "canvas-tote" in "Black"
And the cart holds 3 of the product "enamel-mug"
Given the cart holds 2 of the product "wool-beanie" in "L/XL / Navy"
Given the cart holds 1 of the product "field-notebook" in "128 pages"
```

Pattern: `/^the cart holds (\d+) of the product "([^"]*)"(?: in "([^"]*)")?$/`

### When I check out

Presses the checkout button of the cart (in the open cart drawer, or on the cart page), which sends the cart to the platform's hosted checkout. Waits until the page has left the cart.

```gherkin
When I check out
And I check out
When we check out
When check out
Then I check out
```

Pattern: `/^(?:I |we )?check out$/`

### Then I should be on the checkout

The page is (or is not) the platform's hosted checkout (its address holds /checkouts/), where this pack stops.

```gherkin
Then I should be on the checkout
And I should be on the checkout
Then we should be on the checkout
Then I should not be on the checkout
But we should not be on the checkout
```

Pattern: `/^(?:I |we )?should( not)? be on the checkout$/`

### Then the cart note should be "Gift wrap, please"

The note of the order, as the store keeps it with the cart (GET /cart.js), is (or is not) that text.

```gherkin
Then the cart note should be "Gift wrap, please"
And the cart note should be ""
Then the cart note should not be "Leave at the door"
But the cart note should not be ""
Then the cart note should be "Call before delivery"
```

Pattern: `/^the cart note should( not)? be "([^"]*)"$/`

### When I filter the products by "In stock" under "Availability"

Filters the products by a value of one of the store's filters: the box of that value in the group of that heading ("Availability", "Price", "Product type", "Color", a group of the merchant's own). A closed group or a filter drawer is opened first. Waits until the address carries the filter and the list has been loaded again. A value that is already chosen is kept.

```gherkin
When I filter the products by "In stock" under "Availability"
When I filter the products by "Bags" under "Product type"
And I filter the products by "Navy" under "Color"
When we filter the products by "Low Light" under "Light Requirements"
When filter the products by "Out of stock" under "Availability"
```

Pattern: `/^(?:I |we )?filter the products by "([^"]*)" under "([^"]*)"$/`

### When I remove the "In stock" filter

Removes a chosen filter: unticks its box, or uses the "remove" link the theme shows for it.

```gherkin
When I remove the "In stock" filter
When I remove the "Bags" filter
And I remove the "Navy" filter
When we remove the "Low Light" filter
When remove the "Out of stock" filter
```

Pattern: `/^(?:I |we )?remove the "([^"]*)" filter$/`

### When I clear all filters

Clears every chosen filter, with the theme's "Clear all" (or "Remove all") link, or by unticking each box. The sort stays.

```gherkin
When I clear all filters
And I clear all filters
When we clear all filters
When clear all filters
Then I clear all filters
```

Pattern: `/^(?:I |we )?clear all filters$/`

### Then the products should be filtered by "In stock" under "Availability"

A filter is (or is not) chosen: its box is ticked and the address carries it.

```gherkin
Then the products should be filtered by "In stock" under "Availability"
Then the products should be filtered by "Bags" under "Product type"
And the products should be filtered by "Navy" under "Color"
Then the products should not be filtered by "Out of stock" under "Availability"
But the products should not be filtered by "Kitchen" under "Product type"
```

Pattern: `/^the products should( not)? be filtered by "([^"]*)" under "([^"]*)"$/`

### When I filter the products by price from 10 to 30

Filters the products by price: the "from" and "to" fields of the price filter (filter.v.price.gte and filter.v.price.lte), in the visitor's currency. A closed price group is opened first. Waits until the address carries both.

```gherkin
When I filter the products by price from 10 to 30
When I filter the products by price from 0 to 20
And I filter the products by price from 15.50 to 40
When we filter the products by price from 20 to 100
When filter the products by price from 5 to 25
```

Pattern: `/^(?:I |we )?filter the products by price from (\d+(?:[.,]\d+)?) to (\d+(?:[.,]\d+)?)$/`

### Then the price filter should be from 10 to 30

The price filter is set from one price to another (the address and the fields agree).

```gherkin
Then the price filter should be from 10 to 30
Then the price filter should be from 0 to 20
And the price filter should be from 15.50 to 40
Then the price filter should be from 20 to 100
But the price filter should be from 5 to 25
```

Pattern: `/^the price filter should be from (\d+(?:[.,]\d+)?) to (\d+(?:[.,]\d+)?)$/`

### When I sort the products by "Price, low to high"

Sorts the products by one of the store's sort options, named as the page shows it ("Featured", "Best selling", "Alphabetically, A-Z", "Price, low to high", "Price, high to low", "Date, new to old", ...): a drop-down list, a list of choices or a menu, whichever the theme draws. Waits until the address carries the sort (sort_by) and the list has been loaded again.

```gherkin
When I sort the products by "Price, low to high"
When I sort the products by "Alphabetically, Z-A"
And I sort the products by "Best selling"
When we sort the products by "Date, new to old"
When sort the products by "Price, high to low"
```

Pattern: `/^(?:I |we )?sort the products by "([^"]*)"$/`

### Then the products should be sorted by "Price, low to high"

The products are (or are not) sorted by that option: the address carries it, or, with no sort in the address, the sort control shows it.

```gherkin
Then the products should be sorted by "Price, low to high"
Then the products should be sorted by "Featured"
And the products should be sorted by "Alphabetically, A-Z"
Then the products should not be sorted by "Best selling"
But the products should not be sorted by "Price, high to low"
```

Pattern: `/^the products should( not)? be sorted by "([^"]*)"$/`

### Then the product list should include "Canvas Tote"

The product list of the page (the grid of a collection or of the search results) does (or does not) show a product, by its title.

```gherkin
Then the product list should include "Canvas Tote"
Then the product list should include "Wool Beanie"
And the product list should include "Enamel Mug"
Then the product list should not include "Linen Apron"
But the product list should not include "Desk Tray"
```

Pattern: `/^the product list should( not)? include "([^"]*)"$/`

### Then the product list should show 6 products

The product list of the page shows that many products (on this page of the list).

```gherkin
Then the product list should show 6 products
Then the product list should show 1 product
And the product list should show 2 products
Then the product list should show 0 products
But the product list should show 7 products
```

Pattern: `/^the product list should show (\d+) products?$/`

### Then the product list should show these products in order:

The product list shows exactly these products, in this order (one title per row of the table).

```gherkin
Then the product list should show these products in order:
And the product list should show these products in order:
Then the product list should show these products in order:
But the product list should show these products in order:
* the product list should show these products in order:
```

Pattern: `/^the product list should show these products in order:$/`

### When I go to page 2 of the product list

Goes to a page of the product list with its pagination: a page by its number, or the next or previous page. Waits until the address carries the page and the list has loaded.

```gherkin
When I go to page 2 of the product list
When I go to page 1 of the product list
And I go to page 3 of the product list
When we go to page 2 of the product list
When go to page 2 of the product list
```

Pattern: `/^(?:I |we )?go to page (\d+) of the product list$/`

### When I go to the next page of the product list

Goes to the next or the previous page of the product list, with its pagination.

```gherkin
When I go to the next page of the product list
When I go to the previous page of the product list
And I go to the next page of the product list
When we go to the previous page of the product list
When go to the next page of the product list
```

Pattern: `/^(?:I |we )?go to the (next|previous) page of the product list$/`

### Then the product list should be on page 2

The product list is on that page (the address, and the page the pagination marks as current).

```gherkin
Then the product list should be on page 2
Then the product list should be on page 1
And the product list should be on page 3
But the product list should be on page 1
* the product list should be on page 2
```

Pattern: `/^the product list should be on page (\d+)$/`

### Then I should see the newsletter form

The page shows (or does not show) the newsletter form: the store's customer form with its email field.

```gherkin
Then I should see the newsletter form
And I should see the newsletter form
Then I should not see the newsletter form
But we should not see the newsletter form
Then we should see the newsletter form
```

Pattern: `/^(?:I |we )?should( not)? see the newsletter form$/`

### Then the newsletter email field should be required

The newsletter form's email field is (or is not) required.

```gherkin
Then the newsletter email field should be required
And the newsletter email field should be required
Then the newsletter email field should not be required
But the newsletter email field should not be required
* the newsletter email field should be required
```

Pattern: `/^the newsletter email field should( not)? be required$/`

### When I sign up for the newsletter with "not-an-email"

Signs up for the newsletter with an email address: fills in the form's email field and presses its button. The browser may refuse the address before anything is sent; otherwise waits for the store's answer. For refusals: an address that goes through makes a customer record.

```gherkin
When I sign up for the newsletter with "not-an-email"
When I sign up for the newsletter with "jane@example"
And I sign up for the newsletter with ""
When we sign up for the newsletter with "jane@@example.com"
When sign up for the newsletter with "jane@example"
```

Pattern: `/^(?:I |we )?sign up for the newsletter with "([^"]*)"$/`

### Then the newsletter sign-up should be refused

The newsletter sign-up was refused: by the browser (an address it does not accept, the field shows as invalid) or by the store (the form comes back with its error). A message can be named: the store's error, or the browser's own words.

```gherkin
Then the newsletter sign-up should be refused
Then the newsletter sign-up should be refused with "Email is invalid."
And the newsletter sign-up should be refused
Then the newsletter sign-up should be refused with "Email can't be blank."
But the newsletter sign-up should be refused with "invalid"
```

Pattern: `/^the newsletter sign-up should be refused(?: with "([^"]*)")?$/`

### Then I should see the store password page

The page is (or is not) the store's password page: a store that is not open yet sends every visitor there, with its storefront password form.

```gherkin
Then I should see the store password page
And I should see the store password page
Then I should not see the store password page
But we should not see the store password page
Then we should see the store password page
```

Pattern: `/^(?:I |we )?should( not)? see the store password page$/`

### When I enter the store with the password "webship-demo"

Enters a store that is not open yet with its password: fills in the storefront password form and sends it, then waits for the store's answer.

```gherkin
When I enter the store with the password "webship-demo"
When I enter the store with the password "wrong"
And I enter the store with the password ""
When we enter the store with the password "opening-soon"
When enter the store with the password "letmein"
```

Pattern: `/^(?:I |we )?enter the store with the password "([^"]*)"$/`

### Then the store password should be refused

The store refused the password: the password page is shown again with its error, which can be named.

```gherkin
Then the store password should be refused
Then the store password should be refused with "Wrong password."
And the store password should be refused
But the store password should be refused with "Wrong password"
* the store password should be refused
```

Pattern: `/^the store password should be refused(?: with "([^"]*)")?$/`

### Then I should be in the store

The visitor is in the store: a storefront page is shown, not the password page.

```gherkin
Then I should be in the store
And I should be in the store
Then we should be in the store
But I should be in the store
* we should be in the store
```

Pattern: `/^(?:I |we )?should be in the store$/`

### When I choose "Canada" as the country

Chooses a country (and with it the currency) or a language in the store's selector, the way a person does: the entry of the drop-down list, or the button of the list behind the selector's disclosure. The country is named as the selector shows it ("Canada") or by its code ("CA"). Waits until the store has answered and the page shows the new country or language.

```gherkin
When I choose "Canada" as the country
When I choose "Germany" as the country
And I choose "Français" as the language
When we choose "English" as the language
When choose "GB" as the country
```

Pattern: `/^(?:I |we )?choose "([^"]*)" as the (country|language)$/`

### Then the store country should be "Canada"

The country of the store's visit (Shopify.country) is (or is not) that one, named as the selector shows it or by its code.

```gherkin
Then the store country should be "Canada"
Then the store country should be "US"
And the store country should be "Germany"
Then the store country should not be "United States"
But the store country should not be "CA"
```

Pattern: `/^the store country should( not)? be "([^"]*)"$/`

### Then the store language should be "Français"

The language of the store's page (Shopify.locale) is (or is not) that one, named as the selector shows it or by its code.

```gherkin
Then the store language should be "Français"
Then the store language should be "en"
And the store language should be "English"
Then the store language should not be "fr"
But the store language should not be "Deutsch"
```

Pattern: `/^the store language should( not)? be "([^"]*)"$/`

### Then the store currency should be "CAD"

The currency of the store's prices for this visit (Shopify.currency.active) is (or is not) that one, by its code.

```gherkin
Then the store currency should be "CAD"
Then the store currency should be "USD"
And the store currency should be "EUR"
Then the store currency should not be "USD"
But the store currency should not be "GBP"
```

Pattern: `/^the store currency should( not)? be "([^"]*)"$/`

### Then the country selector should list "Canada"

The country or language selector does (or does not) offer that choice, by its name or code.

```gherkin
Then the country selector should list "Canada"
Then the language selector should list "Français"
And the country selector should list "GB"
Then the country selector should not list "Atlantis"
But the language selector should not list "Klingon"
```

Pattern: `/^the (country|language) selector should( not)? list "([^"]*)"$/`

### Then the country selector should show the current country

The country or language selector shows the visit's own country or language: its current value is the one the store reports (Shopify.country, Shopify.locale), wherever the visitor is.

```gherkin
Then the country selector should show the current country
Then the language selector should show the current language
And the country selector should show the current country
But the language selector should show the current language
* the country selector should show the current country
```

Pattern: `/^the (country|language) selector should show the current (?:country|language)$/`

### Then I should see the cookie banner

The cookie banner is (or is not) shown. The platform shows it to visitors in regions that need one, until they make a choice; a theme or an app may draw its own.

```gherkin
Then I should see the cookie banner
And I should see the cookie banner
Then I should not see the cookie banner
But we should not see the cookie banner
Then we should see the cookie banner
```

Pattern: `/^(?:I |we )?should( not)? see the cookie banner$/`

### When I accept the cookies

Accepts or declines the cookies with the banner's own button, and waits until the banner is gone and the store has recorded the choice.

```gherkin
When I accept the cookies
When I decline the cookies
And I accept the cookies
When we decline the cookies
When accept the cookies
```

Pattern: `/^(?:I |we )?(accept|decline) the cookies$/`

### When I open the cookie preferences

Opens the cookie preferences: the banner's "Manage preferences" button, or the store's "Cookie preferences" link when the banner is gone (the platform's privacy banner can also open them by itself). Waits until the preferences are shown.

```gherkin
When I open the cookie preferences
And I open the cookie preferences
When we open the cookie preferences
When open the cookie preferences
Then I open the cookie preferences
```

Pattern: `/^(?:I |we )?open the cookie preferences$/`

### When I allow the "Analytics" cookies

Allows or refuses one kind of cookies in the open cookie preferences ("Analytics", "Marketing", "Preferences"), by its label.

```gherkin
When I allow the "Analytics" cookies
When I refuse the "Marketing" cookies
And I allow the "Preferences" cookies
When we refuse the "Analytics" cookies
When allow the "Marketing" cookies
```

Pattern: `/^(?:I |we )?(allow|refuse) the "([^"]*)" cookies$/`

### When I save the cookie preferences

Saves the choices made in the cookie preferences, and waits until they are closed and recorded.

```gherkin
When I save the cookie preferences
And I save the cookie preferences
When we save the cookie preferences
When save the cookie preferences
Then I save the cookie preferences
```

Pattern: `/^(?:I |we )?save the cookie preferences$/`

### Then the tracking consent for "analytics" should be "yes"

The visitor's tracking consent for one purpose ("analytics", "marketing", "preferences", "sale of data"), as the store records it: "yes", "no" or "undecided".

```gherkin
Then the tracking consent for "analytics" should be "yes"
Then the tracking consent for "marketing" should be "no"
And the tracking consent for "preferences" should be "undecided"
Then the tracking consent for "analytics" should not be "yes"
But the tracking consent for "sale of data" should not be "undecided"
```

Pattern: `/^the tracking consent for "([^"]*)" should( not)? be "([^"]*)"$/`

### Then the visitor's tracking consent should be decided

The visitor has (or has not) made a choice about tracking: any purpose answered "yes" or "no".

```gherkin
Then the visitor's tracking consent should be decided
Then the visitor's tracking consent should not be decided
And the visitor's tracking consent should be decided
But the visitor's tracking consent should not be decided
* the visitor's tracking consent should be decided
```

Pattern: `/^the visitor's tracking consent should( not)? be decided$/`

### When I choose "Navy" for "Color"

Chooses a value of one option of the product (its colour, its size, ...) in the variant picker, the way a person does: the button or swatch with that name, or the entry of the drop-down list labelled with the option's name. Waits until the theme shows the choice and has updated the product form's variant.

```gherkin
When I choose "Navy" for "Color"
When I choose "L/XL" for "Size"
And I choose "128 pages" for "Pages"
When we choose "Polished" for "Finish"
When choose "Black" for "Color"
```

Pattern: `/^(?:I |we )?choose "([^"]*)" for "([^"]*)"$/`

### Then "Navy" should be chosen for "Color"

A value of an option is (or is not) the one chosen in the variant picker.

```gherkin
Then "Navy" should be chosen for "Color"
Then "S/M" should be chosen for "Size"
And "64 pages" should be chosen for "Pages"
Then "Rust" should not be chosen for "Color"
But "L/XL" should not be chosen for "Size"
```

Pattern: `/^"([^"]*)" should( not)? be chosen for "([^"]*)"$/`

### Then the selected variant should be "S/M / Navy"

The variant the product form will add is (or is not) the one with that title: its option values joined with " / " ("S/M / Navy"), as the store names it.

```gherkin
Then the selected variant should be "S/M / Navy"
Then the selected variant should be "Black"
And the selected variant should be "128 pages"
Then the selected variant should not be "L/XL / Rust"
But the selected variant should not be "Olive"
```

Pattern: `/^the selected variant should( not)? be "([^"]*)"$/`

### Then the selected variant should be available

The selected variant can (or cannot) be bought: the store's product data says whether it is available.

```gherkin
Then the selected variant should be available
And the selected variant should be available
Then the selected variant should not be available
But the selected variant should not be available
* the selected variant should be available
```

Pattern: `/^the selected variant should( not)? be available$/`

### When I set the quantity to 3

Sets the quantity of the product page to a number (its quantity field).

```gherkin
When I set the quantity to 3
When I set the quantity to 1
And I set the quantity to 2
When we set the quantity to 5
When set the quantity to 10
```

Pattern: `/^(?:I |we )?set the quantity to (\d+)$/`

### When I increase the quantity

Raises or lowers the quantity of the product page by one, with its plus or minus button.

```gherkin
When I increase the quantity
When I decrease the quantity
And I increase the quantity
When we decrease the quantity
When increase the quantity
```

Pattern: `/^(?:I |we )?(increase|decrease) the quantity$/`

### Then the quantity should be 3

The quantity field of the product page holds that number.

```gherkin
Then the quantity should be 3
Then the quantity should be 1
And the quantity should be 2
Then the quantity should not be 0
But the quantity should not be 5
```

Pattern: `/^the quantity should( not)? be (\d+)$/`

### When I add the product to the cart

Adds the product, with the chosen variant and quantity, to the cart: presses the product form's add button and waits for the store's answer (POST /cart/add or /cart/add.js), then for the theme to show it (a cart drawer, a notification, or the cart page).

```gherkin
When I add the product to the cart
And I add the product to the cart
When we add the product to the cart
When add the product to the cart
Then I add the product to the cart
```

Pattern: `/^(?:I |we )?add the product to the cart$/`

### Then the product should be sold out

The product, with the chosen variant, is (or is not) sold out: its add button is disabled and the store's product data says it is not available.

```gherkin
Then the product should be sold out
And the product should be sold out
Then the product should not be sold out
But the product should not be sold out
* the product should be sold out
```

Pattern: `/^the product should( not)? be sold out$/`

### Then I should be able to add the product to the cart

The add to cart button of the product form can (or cannot) be pressed.

```gherkin
Then I should be able to add the product to the cart
And I should be able to add the product to the cart
Then I should not be able to add the product to the cart
But we should not be able to add the product to the cart
Then we should be able to add the product to the cart
```

Pattern: `/^(?:I |we )?should( not)? be able to add the product to the cart$/`

### Then adding to the cart should be refused

The store refused the last add to the cart (a sold-out variant, more than the stock): its answer was an error, and the theme shows the message, which can be named.

```gherkin
Then adding to the cart should be refused
Then adding to the cart should be refused with "You can't add more Canvas Tote - Natural to the cart."
And adding to the cart should be refused
Then adding to the cart should be refused with "is already sold out"
But adding to the cart should be refused with "You can't add more"
```

Pattern: `/^adding to the cart should be refused(?: with "([^"]*)")?$/`

### Then I should see the dynamic checkout button

The product form shows (or does not show) the dynamic checkout button: the platform's button that takes the visitor straight to the checkout ("Buy it now", or a wallet's own button), drawn in its own container in the form.

```gherkin
Then I should see the dynamic checkout button
And I should see the dynamic checkout button
Then I should not see the dynamic checkout button
But we should not see the dynamic checkout button
Then we should see the dynamic checkout button
```

Pattern: `/^(?:I |we )?should( not)? see the dynamic checkout button$/`

### When I press the dynamic checkout button

Presses the dynamic checkout button of the product form, which leaves the store for the checkout. Waits until the page has changed.

```gherkin
When I press the dynamic checkout button
And I press the dynamic checkout button
When we press the dynamic checkout button
When press the dynamic checkout button
Then I press the dynamic checkout button
```

Pattern: `/^(?:I |we )?press the dynamic checkout button$/`

### Then the product price should be "$24.00"

The price shown with the product (the first price of the product's price block, a sale price when it is on sale) is (or is not) that amount. Amounts are compared as numbers: "$24" and "$24.00" are the same.

```gherkin
Then the product price should be "$24.00"
Then the product price should be "$9.00"
And the product price should be "€25.76 EUR"
Then the product price should not be "$12.00"
But the product price should not be "$0.00"
```

Pattern: `/^the product price should( not)? be "([^"]*)"$/`

### When I type "tote" in the search box

Types a text in the store's search box, a key at a time as a person does, and waits for the store's suggestions (GET /search/suggest) and for the theme to show them. A search box behind a "Search" button is opened first.

```gherkin
When I type "tote" in the search box
When I type "wool" in the search box
And I type "note" in the search box
When we type "mug" into the search box
When type "card" in the search box
```

Pattern: `/^(?:I |we )?type "([^"]*)" in(?:to)? the search box$/`

### Then the search suggestions should be shown

The suggestions of the search box are (or are not) shown.

```gherkin
Then the search suggestions should be shown
And the search suggestions should be shown
Then the search suggestions should not be shown
But the search suggestions should not be shown
* the search suggestions should be shown
```

Pattern: `/^the search suggestions should( not)? be shown$/`

### Then the search suggestions should list "Canvas Tote"

The search suggestions do (or do not) list an entry (a product, a collection, a page or a suggested search), by its title.

```gherkin
Then the search suggestions should list "Canvas Tote"
And the search suggestions should list "Wool Beanie"
Then the search suggestions should not list "Enamel Mug"
But the search suggestions should not list "Linen Apron"
Then the search suggestions should list "Bags"
```

Pattern: `/^the search suggestions should( not)? list "([^"]*)"$/`

### When I choose the search suggestion "Canvas Tote"

Opens one of the search suggestions, by its title, and waits for its page.

```gherkin
When I choose the search suggestion "Canvas Tote"
And I choose the search suggestion "Wool Beanie"
When we choose the search suggestion "Field Notebook"
When choose the search suggestion "Bags"
When I choose the search suggestion "Enamel Mug"
```

Pattern: `/^(?:I |we )?choose the search suggestion "([^"]*)"$/`

### When I close the search suggestions

Closes the search suggestions with Escape, as a keyboard user does, and waits until they are gone.

```gherkin
When I close the search suggestions
And I close the search suggestions
When we close the search suggestions
When close the search suggestions
Then I close the search suggestions
```

Pattern: `/^(?:I |we )?close the search suggestions$/`

### When I search the store for "tote"

Searches the store for a text: types it in the search box and sends the search with Enter, then waits for the search results page.

```gherkin
When I search the store for "tote"
When I search the store for "wool"
And I search the store for "notebook"
When we search the store for "nothing like this"
When search the store for "mug"
```

Pattern: `/^(?:I |we )?search the store for "([^"]*)"$/`

### Then the page should be a storefront page

The page is (or is not) a page of an online store on the platform: it carries the store's globals (`window.Shopify` with the shop and its routes). A page of another site, an error page of a proxy or the hosted checkout does not.

```gherkin
Then the page should be a storefront page
Then this page should be a storefront page
And the page should be a storefront page
Then the page should not be a storefront page
But this page should not be a storefront page
```

Pattern: `/^(?:the|this) page should( not)? be a storefront page$/`

### Then the page should belong to the store "webship-demo-store.example"

The page belongs to the store with that shop domain: the `shop` of `window.Shopify`, the store's own domain on the platform, whatever domain the visitor sees.

```gherkin
Then the page should belong to the store "webship-demo-store.example"
Then this page should belong to the store "webship-demo-store.example"
And the page should belong to the store "my-store.example"
Then the page should not belong to the store "another-store.example"
But this page should not belong to the store "old-store.example"
```

Pattern: `/^(?:the|this) page should( not)? belong to the store "([^"]*)"$/`

### Then the page type should be "product"

The type of the page, as the store reports it (`ShopifyAnalytics.meta.page.pageType`): "home", "collection", "product", "searchresults", "cart", "page" and others.

```gherkin
Then the page type should be "product"
Then the page type should be "collection"
And the page type should be "searchresults"
Then the page type should not be "home"
But the page type should not be "cart"
```

Pattern: `/^the page type should( not)? be "([^"]*)"$/`

### Then the store should use the theme "Webship demo"

The store runs that theme: the theme's name in its settings (`window.Shopify.theme`), compared with the schema name first, then with the name the merchant gave the copy.

```gherkin
Then the store should use the theme "Webship demo"
And the store should use the theme "Webship demo"
Then the store should use the theme "My theme"
Then the store should not use the theme "Old theme"
But the store should not use the theme "Retired theme"
```

Pattern: `/^the store should( not)? use the theme "([^"]*)"$/`

### When I close any pop-ups

Closes the marketing pop-ups that cover the page (a sign-up offer, a discount wheel): modal dialogs that are not the store's own drawers, menus or cookie banner. Each is closed the way a person closes it, with its close button or Escape. Does nothing when there is none. The steps of this pack also close such a pop-up when it covers what they click.

```gherkin
When I close any pop-ups
When I close any pop-up
And I close any pop-ups
When we close any pop-ups
When close any pop-up
```

Pattern: `/^(?:I |we )?close any pop-ups?$/`

### Then no pop-up should cover the page

No marketing pop-up covers the page. The store's own drawers, menus and cookie banner do not count.

```gherkin
Then no pop-up should cover the page
And no pop-up should cover the page
Then no pop-up should cover the page
But no pop-up should cover the page
* no pop-up should cover the page
```

Pattern: `/^no pop-up should cover the page$/`
