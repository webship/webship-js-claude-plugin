# @webship-js/webflow-steps

> Source: @webship-js/webflow-steps 2.1.6 (npm, MIT), https://github.com/webship/webflow-steps. Generated 2027-01-01 by scripts/refresh-knowledge.sh.

## Contents

- Then I should see 3 items in the "features" collection list
- Then I should see at least 1 item in the "features" collection list
- Then the "features" collection list should not be empty
- Then the "archive" collection list should show the empty message
- Then the "features" collection list should contain "Fast"
- When I open the cart
- Then the cart should be open
- Then the cart should be empty
- Then the cart should contain 1 item
- Then the cart should contain "Course"
- Then the cart total should contain "19"
- When I continue to checkout
- When I add the product to the cart
- Then the product should be out of stock
- Then I should see the add to cart error
- Then I should see the checkout form
- Then the checkout form should have the "customer information" section
- When I select the "Monthly" tab
- Then the "Monthly" tab should be selected
- Then the "Monthly" tab content should be visible
- When I go to the next slide
- Then the slider should show slide 1 of 3
- Then the slider should have 3 slides
- When I open the "Products" dropdown
- Then the "Products" dropdown should be open
- Then the "Products" dropdown should list "Pricing"
- When I open the lightbox
- When I close the lightbox
- Then the lightbox should be open
- Given the form endpoint accepts submissions
- Given the form endpoint rejects submissions
- Given the Turnstile challenge passes
- When I submit the form
- Then I should see the form success message
- Then I should see the form error message
- Then the form success message should contain "Thank you"
- Then the form should be protected by a challenge
- Then the form submit button should be disabled
- Then the background video should be playing
- Then the background video should have a pause control
- When I pause the background video
- Then I should see the navigation menu
- When I open the mobile menu
- Then the mobile menu should be open
- Then the "Home" navigation link should be the current page
- Then the navigation should list "Home"
- Then this should be a published page
- Then this should be the site "6a282ca3f318327eefc29a02"
- Then I should see the hosting badge

Step definitions for webship-js that understand the markup Webflow publishes: the Navbar, the current page link, CMS collection lists and forms.

- Install: `npm install --save-dev @webship-js/webflow-steps`
- npm: https://www.npmjs.com/package/@webship-js/webflow-steps
- Source: https://github.com/webship/webflow-steps
- Docs: https://webship.co/docs/webship-js/2.0.x/webflow-step-definitions
- Load it: add `'node_modules/@webship-js/webflow-steps/tests/step-definitions/*.steps.js'` to `require` in cucumber.js, after the webship-js steps (the pack's README has the details).

## Steps (49)

### Then I should see 3 items in the "features" collection list

Assert the number of items rendered inside a named CMS collection list. The count is polled for the wait budget, so a list that is still rendering is waited for; items hidden by conditional visibility are not counted.

```gherkin
Then I should see 3 items in the "features" collection list
Then I should see 2 items in the "team" collection list
And we should see 2 items in the "pricing" collection list
Then I should see 1 item in the "features" collection list
And should see 3 items in the "team" collection list
```

Pattern: `/^(I |we )*should see (\d+) items? in the "([^"]*)" collection list$/`

Docs: https://webship.co/docs/webship-js/2.0.x/webflow-step-definitions/then-i-should-see-3-items-in-the-collection-list

### Then I should see at least 1 item in the "features" collection list

Assert a named collection list renders at least a number of items, for a list whose length changes with the content.

```gherkin
Then I should see at least 1 item in the "features" collection list
Then I should see at least 2 items in the "team" collection list
And we should see at least 3 items in the "pricing" collection list
Then I should see at least 1 item in the "news" collection list
And should see at least 2 items in the "events" collection list
```

Pattern: `/^(I |we )*should see at least (\d+) items? in the "([^"]*)" collection list$/`

Docs: https://webship.co/docs/webship-js/2.0.x/webflow-step-definitions/then-i-should-see-at-least-1-item-in-the-collection-list

### Then the "features" collection list should not be empty

Assert that a named collection list rendered at least one item, or, with "should be empty", none.

```gherkin
Then the "features" collection list should not be empty
Then the "team" collection list should not be empty
And the "pricing" collection list should not be empty
Then the "archive" collection list should be empty
And the "events" collection list should be empty
```

Pattern: `/^the "([^"]*)" collection list should( not)* be empty$/`

Docs: https://webship.co/docs/webship-js/2.0.x/webflow-step-definitions/then-the-collection-list-should-not-be-empty

### Then the "archive" collection list should show the empty message

Assert a collection list shows Webflow's empty state (`.w-dyn-empty`, the "No items found." message a Collection List renders when the collection has no items), or, with "should not", that it does not.

```gherkin
Then the "archive" collection list should show the empty message
Then the "events" collection list should show the empty state
And the "team" collection list should not show the empty message
Then the "news" collection list should show the empty message
And the "features" collection list should not show the empty state
```

Pattern: `/^the "([^"]*)" collection list should( not)* show the empty (?:message|state)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/webflow-step-definitions/then-the-collection-list-should-show-the-empty-message

### Then the "features" collection list should contain "Fast"

Assert that an item of a named collection list shows a text, or, with "should not", that no item does.

```gherkin
Then the "features" collection list should contain "Fast"
Then the "team" collection list should contain "Ava Stone"
And the "pricing" collection list should contain "Starter"
Then the "team" collection list should not contain "Former employee"
And the "features" collection list should not contain "Draft feature"
```

Pattern: `/^the "([^"]*)" collection list should( not)* contain "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/webflow-step-definitions/then-the-collection-list-should-contain

### When I open the cart

Open or close the Webflow cart with its open or close link, and wait until the cart is shown or hidden. The step does nothing when the cart is already in the state asked for.

```gherkin
When I open the cart
When I close the cart
When we open the cart
And I open the cart
And we close the cart
```

Pattern: `/^(I |we )*(open|close) the cart$/`

Docs: https://webship.co/docs/webship-js/2.0.x/webflow-step-definitions/when-i-open-the-cart

### Then the cart should be open

Assert the Webflow cart is, or is not, open.

```gherkin
Then the cart should be open
Then the cart should be closed
And the cart should not be open
Then the cart should not be closed
And the cart should be closed
```

Pattern: `/^the cart should( not)* be (open|closed)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/webflow-step-definitions/then-the-cart-should-be-open

### Then the cart should be empty

Assert the Webflow cart is, or is not, empty: the count in its open link is zero (and its list has no item).

```gherkin
Then the cart should be empty
Then the cart should not be empty
And the cart should be empty
Then the cart should not be empty
And the cart should not be empty
```

Pattern: `/^the cart should( not)* be empty$/`

Docs: https://webship.co/docs/webship-js/2.0.x/webflow-step-definitions/then-the-cart-should-be-empty

### Then the cart should contain 1 item

Assert how many items the Webflow cart holds, from the count in its open link.

```gherkin
Then the cart should contain 1 item
Then the cart should contain 2 items
And the cart should contain 0 items
Then the cart should contain 3 items
And the cart should contain 1 item
```

Pattern: `/^the cart should contain (\d+) items?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/webflow-step-definitions/then-the-cart-should-contain-1-item

### Then the cart should contain "Course"

Assert the Webflow cart holds, or does not hold, a product by its name, as the cart lists it (`.w-commerce-commercecartproductname`).

```gherkin
Then the cart should contain "Course"
Then the cart should contain "UI/UX Design Course"
And the cart should not contain "Gift card"
Then the cart should not contain "Course"
And the cart should contain "Sticker pack"
```

Pattern: `/^the cart should( not)* contain "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/webflow-step-definitions/then-the-cart-should-contain

### Then the cart total should contain "19"

Assert the total of the Webflow cart (`.w-commerce-commercecartordervalue`) contains a text, such as the amount.

```gherkin
Then the cart total should contain "19"
Then the cart total should contain "$49.00"
And the cart total should contain "EUR"
Then the cart total should contain "38"
And the cart total should contain "0"
```

Pattern: `/^the cart total should contain "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/webflow-step-definitions/then-the-cart-total-should-contain

### When I continue to checkout

Follow the checkout button of the open Webflow cart ("Continue to Checkout") to the checkout page.

```gherkin
When I continue to checkout
When we continue to checkout
And I continue to checkout
And we continue to checkout
Then I continue to checkout
```

Pattern: `/^(I |we )*continue to checkout$/`

Docs: https://webship.co/docs/webship-js/2.0.x/webflow-step-definitions/when-i-continue-to-checkout

### When I add the product to the cart

Add the product of the page to the cart with its Add to cart button, and wait until the cart count goes up or the add to cart error appears. On a real store this changes the store's data: use a store in test mode.

```gherkin
When I add the product to the cart
When we add the product to the cart
And I add the product to the cart
And we add the product to the cart
Then I add the product to the cart
```

Pattern: `/^(I |we )*add the product to the cart$/`

Docs: https://webship.co/docs/webship-js/2.0.x/webflow-step-definitions/when-i-add-the-product-to-the-cart

### Then the product should be out of stock

Assert the product of the page is, or is not, out of stock: Webflow shows `.w-commerce-commerceaddtocartoutofstock` in place of the Add to cart form.

```gherkin
Then the product should be out of stock
Then the product should not be out of stock
And the product should be out of stock
Then the product should not be out of stock
And the product should not be out of stock
```

Pattern: `/^the product should( not)* be out of stock$/`

Docs: https://webship.co/docs/webship-js/2.0.x/webflow-step-definitions/then-the-product-should-be-out-of-stock

### Then I should see the add to cart error

Assert the add to cart error message is, or is not, shown: Webflow shows `.w-commerce-commerceaddtocarterror` when a product cannot be added (an option is not chosen, or the quantity is not available).

```gherkin
Then I should see the add to cart error
Then I should not see the add to cart error
And we should see the add to cart error
Then we should not see the add to cart error
And I should not see the add to cart error
```

Pattern: `/^(I |we )*should( not)* see the add to cart error$/`

Docs: https://webship.co/docs/webship-js/2.0.x/webflow-step-definitions/then-i-should-see-the-add-to-cart-error

### Then I should see the checkout form

Assert the checkout page shows its form (`.w-commerce-commercecheckoutformcontainer`).

```gherkin
Then I should see the checkout form
Then we should see the checkout form
And I should see the checkout form
Then I should not see the checkout form
And we should not see the checkout form
```

Pattern: `/^(I |we )*should( not)* see the checkout form$/`

Docs: https://webship.co/docs/webship-js/2.0.x/webflow-step-definitions/then-i-should-see-the-checkout-form

### Then the checkout form should have the "customer information" section

Assert the checkout form has, or does not have, one of its sections: customer information, shipping address, shipping methods, payment or order summary. A section the designer removed, or a digital product that needs no shipping, is not on the page.

```gherkin
Then the checkout form should have the "customer information" section
Then the checkout form should have the "payment" section
And the checkout form should have the "order summary" section
Then the checkout form should not have the "shipping methods" section
And the checkout form should have the "shipping address" section
```

Pattern: `/^the checkout form should( not)* have the "(customer information|shipping address|shipping methods|payment|order summary)" section$/`

Docs: https://webship.co/docs/webship-js/2.0.x/webflow-step-definitions/then-the-checkout-form-should-have-the-section

### When I select the "Monthly" tab

Select a tab of a Webflow Tabs element by its text, and wait until it is the selected one. Selecting the selected tab does nothing.

```gherkin
When I select the "Monthly" tab
When I select the "Custom Project" tab
When we select the "Overview" tab
And I select the "Specifications" tab
And we select the "Reviews" tab
```

Pattern: `/^(I |we )*select the "([^"]*)" tab$/`

Docs: https://webship.co/docs/webship-js/2.0.x/webflow-step-definitions/when-i-select-the-tab

### Then the "Monthly" tab should be selected

Assert a tab is, or is not, the selected one: `aria-selected="true"`, and the `w--current` class Webflow puts on it.

```gherkin
Then the "Monthly" tab should be selected
Then the "Custom Project" tab should not be selected
And the "Overview" tab should be selected
Then the "Reviews" tab should not be selected
And the "Specifications" tab should be selected
```

Pattern: `/^the "([^"]*)" tab should( not)* be selected$/`

Docs: https://webship.co/docs/webship-js/2.0.x/webflow-step-definitions/then-the-tab-should-be-selected

### Then the "Monthly" tab content should be visible

Assert the content of a tab is, or is not, shown: its `.w-tab-pane` has `w--tab-active` and is displayed.

```gherkin
Then the "Monthly" tab content should be visible
Then the "Custom Project" tab content should not be visible
And the "Overview" tab content should be visible
Then the "Reviews" tab content should not be visible
And the "Specifications" tab content should be visible
```

Pattern: `/^the "([^"]*)" tab content should( not)* be visible$/`

Docs: https://webship.co/docs/webship-js/2.0.x/webflow-step-definitions/then-the-tab-content-should-be-visible

### When I go to the next slide

Go to the next or the previous slide of a Webflow slider with its arrow, and wait until the shown slide changes. Without a name it is the first slider of the page; with one, the slider that has that class.

```gherkin
When I go to the next slide
When I go to the previous slide
When we go to the next slide of the "reviews-slider" slider
And I go to the previous slide of the "gallery" slider
And we go to the next slide
```

Pattern: `/^(I |we )*go to the (next|previous) slide(?: of the "([^"]*)" slider)?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/webflow-step-definitions/when-i-go-to-the-next-slide

### Then the slider should show slide 1 of 3

Assert which slide of a Webflow slider is shown, from `aria-hidden` on its slides. Without a name it is the first slider of the page.

```gherkin
Then the slider should show slide 1 of 3
Then the slider should show slide 2 of 3
And the "reviews-slider" slider should show slide 1 of 3
Then the "gallery" slider should show slide 3 of 5
And the slider should show slide 1 of 4
```

Pattern: `/^the (?:"([^"]*)" )?slider should show slide (\d+) of (\d+)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/webflow-step-definitions/then-the-slider-should-show-slide-1-of-3

### Then the slider should have 3 slides

Assert how many slides a Webflow slider has. Without a name it is the first slider of the page.

```gherkin
Then the slider should have 3 slides
Then the "reviews-slider" slider should have 3 slides
And the "gallery" slider should have 8 slides
Then the slider should have 1 slide
And the "testi-slider" slider should have 4 slides
```

Pattern: `/^the (?:"([^"]*)" )?slider should have (\d+) slides?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/webflow-step-definitions/then-the-slider-should-have-3-slides

### When I open the "Products" dropdown

Open or close a Webflow dropdown by the text of its toggle (or a class on it). A dropdown set to open on hover is hovered; any other is clicked. The step does nothing when the dropdown is already in the state asked for.

```gherkin
When I open the "Products" dropdown
When I close the "Products" dropdown
When we open the "Resources" dropdown
And I open the "faq-card" dropdown
And we close the "Resources" dropdown
```

Pattern: `/^(I |we )*(open|close) the "([^"]*)" dropdown$/`

Docs: https://webship.co/docs/webship-js/2.0.x/webflow-step-definitions/when-i-open-the-dropdown

### Then the "Products" dropdown should be open

Assert a Webflow dropdown is, or is not, open.

```gherkin
Then the "Products" dropdown should be open
Then the "Products" dropdown should be closed
And the "Resources" dropdown should not be open
Then the "faq-card" dropdown should be open
And the "Resources" dropdown should not be closed
```

Pattern: `/^the "([^"]*)" dropdown should( not)* be (open|closed)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/webflow-step-definitions/then-the-dropdown-should-be-open

### Then the "Products" dropdown should list "Pricing"

Assert a Webflow dropdown lists, or does not list, a link by its exact text. The links of a closed dropdown are in the markup, so the dropdown need not be open.

```gherkin
Then the "Products" dropdown should list "Pricing"
Then the "Resources" dropdown should list "Documentation"
And the "Products" dropdown should not list "Admin"
Then the "Resources" dropdown should not list "Login"
And the "Products" dropdown should list "Features"
```

Pattern: `/^the "([^"]*)" dropdown should( not)* list "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/webflow-step-definitions/then-the-dropdown-should-list

### When I open the lightbox

Open a Webflow lightbox by clicking its link, and wait until its backdrop is shown. Without a name it is the first lightbox of the page; with one, the lightbox that has that class.

```gherkin
When I open the lightbox
When I open the "about-light-box" lightbox
When we open the lightbox
And I open the "gallery-item" lightbox
And we open the "video-link" lightbox
```

Pattern: `/^(I |we )*open the (?:"([^"]*)" )?lightbox$/`

Docs: https://webship.co/docs/webship-js/2.0.x/webflow-step-definitions/when-i-open-the-lightbox

### When I close the lightbox

Close the open Webflow lightbox with its close control, and wait until its backdrop is hidden.

```gherkin
When I close the lightbox
When we close the lightbox
And I close the lightbox
And we close the lightbox
Then I close the lightbox
```

Pattern: `/^(I |we )*close the lightbox$/`

Docs: https://webship.co/docs/webship-js/2.0.x/webflow-step-definitions/when-i-close-the-lightbox

### Then the lightbox should be open

Assert a Webflow lightbox is, or is not, open.

```gherkin
Then the lightbox should be open
Then the lightbox should be closed
And the lightbox should not be open
Then the lightbox should not be closed
And the lightbox should be open
```

Pattern: `/^the lightbox should( not)* be (open|closed)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/webflow-step-definitions/then-the-lightbox-should-be-open

### Given the form endpoint accepts submissions

Make Webflow's form endpoint accept every submission, as it does for a working form: the runtime hides the form and shows its success message. Nothing leaves the browser. Give it before opening the page.

```gherkin
Given the form endpoint accepts submissions
Given the form endpoint accepts submissions
Given the forms endpoint accepts submissions
And the form endpoint accepts submissions
Given the form endpoint accepts all submissions
```

Pattern: `/^the forms? endpoint accepts (?:all )?submissions$/`

Docs: https://webship.co/docs/webship-js/2.0.x/webflow-step-definitions/given-the-form-endpoint-accepts-submissions

### Given the form endpoint rejects submissions

Make Webflow's form endpoint refuse every submission, as it does when the form is rejected: the runtime keeps the form and shows its error message. Nothing leaves the browser. Give it before opening the page.

```gherkin
Given the form endpoint rejects submissions
Given the form endpoint rejects submissions
Given the forms endpoint rejects submissions
And the form endpoint rejects submissions
Given the form endpoint rejects all submissions
```

Pattern: `/^the forms? endpoint rejects (?:all )?submissions$/`

Docs: https://webship.co/docs/webship-js/2.0.x/webflow-step-definitions/given-the-form-endpoint-rejects-submissions

### Given the Turnstile challenge passes

Let the Cloudflare Turnstile challenge of a protected form pass at once, so the submit button is enabled. A scripted browser cannot solve the real challenge; this replaces Cloudflare's script with a stub that hands the form a token. Give it before opening the page: the runtime loads the script when the page is ready. Use it on a staging copy or with the form endpoint steps, never to bypass the protection of a live form.

```gherkin
Given the Turnstile challenge passes
Given the form challenge passes
Given the form challenge passes
And the Turnstile challenge passes
Given the Turnstile challenge always passes
```

Pattern: `/^the (?:form )?(?:Turnstile )?challenge (?:always )?passes$/`

Docs: https://webship.co/docs/webship-js/2.0.x/webflow-step-definitions/given-the-turnstile-challenge-passes

### When I submit the form

Submit a Webflow form by its submit button, and wait for the runtime's answer (the success or the error message). Without a name it submits the first visible form; with one it submits the form whose name, `data-name`, id or `aria-label` is that text. The form submitted is the one the next success or error steps look at. Fill the fields beforehand with webship-js's "fill in" steps.

```gherkin
When I submit the form
When we submit the form
And I submit the form
When I submit the "Contact Form" form
And we submit the "Newsletter" form
```

Pattern: `/^(I |we )*submit the (?:"([^"]*)" )?form$/`

Docs: https://webship.co/docs/webship-js/2.0.x/webflow-step-definitions/when-i-submit-the-form

### Then I should see the form success message

Assert the Webflow form's success message (`.w-form-done`) is, or is not, visible: the state the runtime shows after the form endpoint accepts a submission. It looks at the form the scenario submitted last, or at any form of the page when none was.

```gherkin
Then I should see the form success message
Then I should see the form success state
And we should see the form success message
Then I should not see the form success message
And I should see the form success state
```

Pattern: `/^(I |we )*should( not)* see the form success (?:message|state)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/webflow-step-definitions/then-i-should-see-the-form-success-message

### Then I should see the form error message

Assert the Webflow form's error message (`.w-form-fail`) is, or is not, visible: the state the runtime shows when the form endpoint refuses a submission or cannot be reached.

```gherkin
Then I should see the form error message
Then I should see the form error state
And we should see the form error message
Then I should not see the form error message
And I should see the form error state
```

Pattern: `/^(I |we )*should( not)* see the form error (?:message|state)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/webflow-step-definitions/then-i-should-see-the-form-error-message

### Then the form success message should contain "Thank you"

Assert the text of the form's success or error message, so a scenario proves the visitor reads the right words, not only that a box appeared.

```gherkin
Then the form success message should contain "Thank you"
Then the form error message should contain "Something went wrong"
And the form success message should contain "received"
Then the form error message should not contain "Thank you"
And the form success message should not contain "Oops"
```

Pattern: `/^the form (success|error) message should( not)* contain "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/webflow-step-definitions/then-the-form-success-message-should-contain

### Then the form should be protected by a challenge

Assert a Webflow form is, or is not, protected against spam by a challenge: a Cloudflare Turnstile site key on the form (`data-turnstile-sitekey`, the default for new Webflow forms) or a reCAPTCHA element (`.w-form-formrecaptcha`).

```gherkin
Then the form should be protected by a challenge
Then the form should be protected by a challenge
And the form should not be protected by a challenge
Then the "Contact Form" form should be protected by a challenge
And the "Newsletter" form should not be protected by a challenge
```

Pattern: `/^the (?:"([^"]*)" )?form should( not)* be protected by a challenge$/`

Docs: https://webship.co/docs/webship-js/2.0.x/webflow-step-definitions/then-the-form-should-be-protected-by-a-challenge

### Then the form submit button should be disabled

Assert the submit button of the form is, or is not, disabled. A form that waits for its Turnstile challenge keeps the button disabled until the challenge passes.

```gherkin
Then the form submit button should be disabled
Then the form submit button should be disabled
And the form submit button should not be disabled
Then the form submit button should not be disabled
And the form submit button should be disabled
```

Pattern: `/^the form submit button should( not)* be disabled$/`

Docs: https://webship.co/docs/webship-js/2.0.x/webflow-step-definitions/then-the-form-submit-button-should-be-disabled

### Then the background video should be playing

Assert the background video is, or is not, playing: the `video` element is not paused.

```gherkin
Then the background video should be playing
Then the background video should not be playing
And the background video should be playing
Then the background video should not be playing
And the background video should be playing
```

Pattern: `/^the background video should( not)* be playing$/`

Docs: https://webship.co/docs/webship-js/2.0.x/webflow-step-definitions/then-the-background-video-should-be-playing

### Then the background video should have a pause control

Assert the background video offers, or does not offer, a visible pause and play control (`.w-background-video--control`). A video that moves for more than five seconds needs one for people who cannot read with it moving.

```gherkin
Then the background video should have a pause control
Then the background video should not have a pause control
And the background video should have a pause control
Then the background video should not have a pause control
And the background video should have a pause control
```

Pattern: `/^the background video should( not)* have a pause control$/`

Docs: https://webship.co/docs/webship-js/2.0.x/webflow-step-definitions/then-the-background-video-should-have-a-pause-control

### When I pause the background video

Pause or play the background video with its control, and wait until the video is in the state asked for. The step does nothing when it already is.

```gherkin
When I pause the background video
When I play the background video
When we pause the background video
And I pause the background video
And we play the background video
```

Pattern: `/^(I |we )*(pause|play) the background video$/`

Docs: https://webship.co/docs/webship-js/2.0.x/webflow-step-definitions/when-i-pause-the-background-video

### Then I should see the navigation menu

Assert the Webflow Navbar (`.w-nav`) is, or is not, visible. A header that was built from plain elements instead of the Navbar element has no `.w-nav`.

```gherkin
Then I should see the navigation menu
Then I should see the navigation
And we should see the navigation menu
Then I should not see the navigation
And I should see the navigation
```

Pattern: `/^(I |we )*should( not)* see the navigation( menu)?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/webflow-step-definitions/then-i-should-see-the-navigation-menu

### When I open the mobile menu

Open or close the collapsed mobile menu with its hamburger button. The step is idempotent: opening a menu that is open, or closing one that is closed, does nothing. It waits until the runtime reports the new state (`aria-expanded`), which is after the menu animation ends.

```gherkin
When I open the mobile menu
When I open the mobile navigation menu
When we close the mobile menu
And I close the mobile navigation menu
When we open the mobile navigation menu
```

Pattern: `/^(I |we )*(open|close) the mobile( navigation)? menu$/`

Docs: https://webship.co/docs/webship-js/2.0.x/webflow-step-definitions/when-i-open-the-mobile-menu

### Then the mobile menu should be open

Assert the mobile menu is open or closed, from the state Webflow's runtime keeps (`aria-expanded` on the button, and `w--open`), polled for the wait budget because the menu animates. On a desktop viewport the menu is never open.

```gherkin
Then the mobile menu should be open
Then the mobile menu should be closed
And the mobile navigation menu should be open
Then the mobile menu should not be open
And the mobile navigation menu should not be closed
```

Pattern: `/^the mobile( navigation)? menu should( not)* be (open|closed)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/webflow-step-definitions/then-the-mobile-menu-should-be-open

### Then the "Home" navigation link should be the current page

Assert a link of the Navbar is, or is not, marked as the current page: `aria-current="page"` in the published HTML, or the `w--current` class that Webflow's runtime adds to a link whose address is the page's. The link is found by its exact text (or its `aria-label`, for a logo link; a text a template repeats for a hover effect counts) among all the links of the Navbar, whatever class they carry, and the menu need not be open.

```gherkin
Then the "Home" navigation link should be the current page
Then the "About" navigation link should not be the current page
And the "Services" navigation link should be the current page
Then the "Contact" navigation link should not be the current page
And the "Home" navigation link should be the current page
```

Pattern: `/^the "([^"]*)" navigation link should( not)* be the current page$/`

Docs: https://webship.co/docs/webship-js/2.0.x/webflow-step-definitions/then-the-navigation-link-should-be-the-current-page

### Then the navigation should list "Home"

Assert the Navbar lists, or does not list, a link by its exact text. The links of a collapsed menu are in the markup whether or not the menu is open, so the step does not open it.

```gherkin
Then the navigation should list "Home"
And the navigation menu should list "Services"
Then the navigation should not list "Admin"
And the navigation should list "Contact"
Then the navigation menu should not list "Login"
```

Pattern: `/^the navigation( menu)? should( not)* list "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/webflow-step-definitions/then-the-navigation-should-list

### Then this should be a published page

Assert that the current page is, or is not, a page published by Webflow: its `<html>` tag carries the `data-wf-page` and `data-wf-site` attributes.

```gherkin
Then this should be a published page
Then this page should be a published page
And this should not be a published page
Then this page should not be a published page
And this page should be a published page
```

Pattern: `/^this( page)? should( not)* be a published page$/`

Docs: https://webship.co/docs/webship-js/2.0.x/webflow-step-definitions/then-this-should-be-a-published-page

### Then this should be the site "6a282ca3f318327eefc29a02"

Assert the id of the Webflow site that published the page, from `data-wf-site`. It proves a scenario runs against the site it was written for (production, staging or a copy). The id is in Webflow's Site settings, under General.

```gherkin
Then this should be the site "6a282ca3f318327eefc29a02"
Then this page should be the site "6a906778b7eda4ebf3917813"
And this should be the site "69d62bbcbf9a56f0284fdb53"
Then this page should be the site "6a1f3c0b9d2e4a5b8c7d6e01"
And this should be the site "6a083ff5f8d83bda5c5b3e15"
```

Pattern: `/^this( page)? should be the site "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/webflow-step-definitions/then-this-should-be-the-site

### Then I should see the hosting badge

Assert the "Made in Webflow" badge is, or is not, shown. Webflow adds the badge (`a.w-webflow-badge`, fixed at the bottom right of the page) to sites on its free hosting plan; a site on a paid plan does not have it. Use the negative form on a production site. The badge is added by Webflow's script when the page has loaded, so the negative form waits a moment for it.

```gherkin
Then I should see the hosting badge
Then I should not see the hosting badge
And we should not see the hosting badge
Then we should see the hosting badge
And I should not see the hosting badge
```

Pattern: `/^(I |we )*should( not)* see the hosting badge$/`

Docs: https://webship.co/docs/webship-js/2.0.x/webflow-step-definitions/then-i-should-see-the-hosting-badge
