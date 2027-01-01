# @webship-js/squarespace-steps

> Source: @webship-js/squarespace-steps 2.2.5 (npm, MIT), https://github.com/webship/squarespace-steps. Generated 2027-01-01 by scripts/refresh-knowledge.sh.

## Contents

- Then the announcement bar should be visible
- Then the announcement bar should say "Free shipping on orders over 50"
- Then the announcement bar should link to "/news"
- When I close the announcement bar
- Then the cookie banner should be visible
- Then the cookie banner should say "We use cookies to improve your experience."
- When I accept the cookies
- When I decline the cookies
- Then the blog should list 3 posts
- Then the blog post "Get Out There!" should be visible
- When I open the blog post "Get Out There!"
- Then the blog post title should be "Get Out There!"
- Then the blog post should show the author "Author Name"
- Then the blog post should show the date "May 28"
- Then the gallery should show 3 images
- When I search the site for "news"
- Then the search results should contain "News"
- Then the search should find 2 results
- Then the search should find no results
- When I fill in the form field "Email" with "info@webship.co"
- When I choose "Press inquiry" for the form field "Inquiry"
- When I submit the form
- Then the form should show an error for the field "Email"
- Then the form should show the error "Email is required."
- Then the form should show the submitted confirmation
- When I fill in the newsletter form field "Email Address" with "subscriber@example.com"
- When I submit the newsletter form
- Then the newsletter form should show an error for the field "Email Address"
- Then the newsletter form should show the error "Email Address is required."
- Then the newsletter form should show the submitted confirmation
- Then the site navigation should contain "Shop"
- Then "News" should be the current navigation item
- Then the desktop navigation should be visible
- Then the mobile navigation toggle should be visible
- When I open the mobile menu
- When I close the mobile menu
- Then the mobile menu should be open
- Then the mobile menu should contain "News"
- When I open the "About" navigation folder
- Then the "About" navigation folder should contain "Contact"
- Then the hero title should be "Starts With You"
- Then the hero call-to-action button should link to "/take-action"
- Then the site footer should be visible
- Then the footer should show a copyright notice
- Then the footer navigation should contain "Contact"
- Then the site should use version "7.1"
- Then the site title should be "Bailard Foundation"
- Then the site language should be "en-US"
- Then the shop should list 6 products
- Then the shop should list the product "Genuine Gemini"
- When I open the product "Genuine Gemini"
- Then the product title should be "Genuine Gemini"
- Then the product price should be "$25.00"
- When I set the product quantity to 2
- When I add the product "Genuine Gemini" to the cart
- When I add the product to the cart
- When I open the cart
- Then the cart should contain 1 item
- Given the announcement bar is switched on with the text "Free shipping on orders over 50" linking to "/news"
- Given the cookie banner is switched on with the text "We use cookies to improve your experience."

webship-js Cucumber/Playwright steps for Squarespace sites (7.1 and the 7.0 Brine family), with a self-contained demo site.

- Install: `npm install --save-dev @webship-js/squarespace-steps`
- npm: https://www.npmjs.com/package/@webship-js/squarespace-steps
- Source: https://github.com/webship/squarespace-steps
- Docs: https://webship.co/docs/webship-js/2.0.x/squarespace-step-definitions
- Load it: add `'node_modules/@webship-js/squarespace-steps/tests/step-definitions/*.steps.js'` and `'node_modules/@webship-js/squarespace-steps/tests/step-definitions/support/*.steps.js'` to `require` in cucumber.js, after the webship-js steps (the pack's README has the details).

## Steps (60)

### Then the announcement bar should be visible

Assert the announcement bar is (or is not) visible. A bar the visitor closed is not visible.

```gherkin
Then the announcement bar should be visible
And the announcement bar should be visible
Then the announcement bar should not be visible
But the announcement bar should not be visible
Then announcement bar should be visible
```

Pattern: `/^(?:the )?announcement bar should( not)* be visible$/`

Docs: https://webship.co/docs/webship-js/2.0.x/squarespace-step-definitions/then-the-announcement-bar-should-be-visible

### Then the announcement bar should say "Free shipping on orders over 50"

Assert the announcement bar shows (or does not show) exactly this text, compared after collapsing whitespace.

```gherkin
Then the announcement bar should say "Free shipping on orders over 50"
And the announcement bar should say "Closed on Monday"
And the announcement bar should say "New collection online now"
But the announcement bar should not say "Sale ends today"
Then announcement bar should say "Welcome"
```

Pattern: `/^(?:the )?announcement bar should( not)* say "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/squarespace-step-definitions/then-the-announcement-bar-should-say

### Then the announcement bar should link to "/news"

Assert the announcement bar does (or does not) link to the given address, compared as written in the markup.

```gherkin
Then the announcement bar should link to "/news"
And the announcement bar should link to "/shop"
And the announcement bar should link to "https://example.com/sale"
But the announcement bar should not link to "/contact"
Then announcement bar should link to "/"
```

Pattern: `/^(?:the )?announcement bar should( not)* link to "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/squarespace-step-definitions/then-the-announcement-bar-should-link-to

### When I close the announcement bar

Close the announcement bar with its close button.

```gherkin
When I close the announcement bar
When we close the announcement bar
And I close the announcement bar
When close the announcement bar
And we close the announcement bar
```

Pattern: `/^(I |we )*close the announcement bar$/`

Docs: https://webship.co/docs/webship-js/2.0.x/squarespace-step-definitions/when-i-close-the-announcement-bar

### Then the cookie banner should be visible

Assert the cookie banner is (or is not) visible.

```gherkin
Then the cookie banner should be visible
And the cookie banner should be visible
Then the cookie banner should not be visible
But the cookie banner should not be visible
Then cookie banner should be visible
```

Pattern: `/^(?:the )?cookie banner should( not)* be visible$/`

Docs: https://webship.co/docs/webship-js/2.0.x/squarespace-step-definitions/then-the-cookie-banner-should-be-visible

### Then the cookie banner should say "We use cookies to improve your experience."

Assert the cookie banner shows (or does not show) exactly this text, compared after collapsing whitespace.

```gherkin
Then the cookie banner should say "We use cookies to improve your experience."
And the cookie banner should say "This site uses cookies."
And the cookie banner should say "Cookies help us run the site."
But the cookie banner should not say "We sell your data."
Then cookie banner should say "Accept our cookies?"
```

Pattern: `/^(?:the )?cookie banner should( not)* say "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/squarespace-step-definitions/then-the-cookie-banner-should-say

### When I accept the cookies

Accept the cookies with the banner's accept button. The banner goes away and the site sets its cookie choice.

```gherkin
When I accept the cookies
When we accept the cookies
And I accept the cookies
When accept the cookies
And we accept the cookies
```

Pattern: `/^(I |we )*accept the cookies$/`

Docs: https://webship.co/docs/webship-js/2.0.x/squarespace-step-definitions/when-i-accept-the-cookies

### When I decline the cookies

Decline the cookies with the banner's decline button. The banner goes away and the site sets its cookie choice. A banner switched on without a decline button has none.

```gherkin
When I decline the cookies
When we decline the cookies
And I decline the cookies
When decline the cookies
And we decline the cookies
```

Pattern: `/^(I |we )*decline the cookies$/`

Docs: https://webship.co/docs/webship-js/2.0.x/squarespace-step-definitions/when-i-decline-the-cookies

### Then the blog should list 3 posts

Assert the blog lists a given number of posts. The count is polled for the wait budget, so a listing that is still rendering is waited for.

```gherkin
Then the blog should list 3 posts
And the blog should list 1 post
Then the blog should list 4 posts
Then blog should list 0 posts
And the blog should list 10 posts
```

Pattern: `/^(?:the )?blog should list (\d+) posts?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/squarespace-step-definitions/then-the-blog-should-list-3-posts

### Then the blog post "Get Out There!" should be visible

Assert a blog post with the given title is (or is not) listed. The title is compared exactly, after collapsing whitespace.

```gherkin
Then the blog post "Get Out There!" should be visible
And the blog post "Our classic croissant recipe" should be visible
Then the blog post "Our summer restock" should not be visible
And the blog post "Preserved Lemons" should be visible
Then blog post "New arrivals" should be visible
```

Pattern: `/^(?:the )?blog post "([^"]*)" should( not)* be visible$/`

Docs: https://webship.co/docs/webship-js/2.0.x/squarespace-step-definitions/then-the-blog-post-should-be-visible

### When I open the blog post "Get Out There!"

Open a blog post from the list by its title.

```gherkin
When I open the blog post "Get Out There!"
When we open the blog post "Preserved Lemons"
And I open the blog post "Our classic croissant recipe"
When open the blog post "Why we use linen instead of canvas"
And we open the blog post "Seasoning a cutting board the right way"
```

Pattern: `/^(I |we )*open the blog post "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/squarespace-step-definitions/when-i-open-the-blog-post

### Then the blog post title should be "Get Out There!"

Assert the post page shows (or does not show) the given title.

```gherkin
Then the blog post title should be "Get Out There!"
And the blog post title should be "Preserved Lemons"
And the blog post title should be "Why we use linen instead of canvas"
But the blog post title should not be "Journal"
Then blog post title should be "Seasoning a cutting board the right way"
```

Pattern: `/^(?:the )?blog post title should( not)* be "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/squarespace-step-definitions/then-the-blog-post-title-should-be

### Then the blog post should show the author "Author Name"

Assert a blog post, on its page or in the list, shows (or does not show) the given author name, as the site writes it.

```gherkin
Then the blog post should show the author "Author Name"
And the blog post should show the author "Michelle Liv"
And the blog post should show the author "Studio Team"
But the blog post should not show the author "Jane Doe"
Then the blog post should not show the author "Guest"
```

Pattern: `/^(?:the )?blog post should( not)* show the author "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/squarespace-step-definitions/then-the-blog-post-should-show-the-author

### Then the blog post should show the date "May 28"

Assert a blog post, on its page or in the list, shows (or does not show) the given date, in the format the site settings give it ("May 28" or "November 1, 2015").

```gherkin
Then the blog post should show the date "May 28"
And the blog post should show the date "November 1, 2015"
And the blog post should show the date "June 2"
But the blog post should not show the date "January 1"
Then the blog post should not show the date "2020"
```

Pattern: `/^(?:the )?blog post should( not)* show the date "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/squarespace-step-definitions/then-the-blog-post-should-show-the-date

### Then the gallery should show 3 images

Assert the page shows a given number of gallery images (items of a gallery grid or reel).

```gherkin
Then the gallery should show 3 images
And the gallery should show 1 image
Then the gallery should show 6 images
Then gallery should show 0 images
And the gallery should show 12 images
```

Pattern: `/^(?:the )?gallery should show (\d+) images?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/squarespace-step-definitions/then-the-gallery-should-show-3-images

### When I search the site for "news"

Search the site: open the search page when it is not the current page, type the words and press Enter.

```gherkin
When I search the site for "news"
When we search the site for "kimchi"
And I search the site for "croissant"
When search the site for "shipping"
And we search the site for "zzzqqq"
```

Pattern: `/^(I |we )*search the site for "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/squarespace-step-definitions/when-i-search-the-site-for

### Then the search results should contain "News"

Assert the search results do (or do not) list a result with the given title, compared exactly.

```gherkin
Then the search results should contain "News"
And the search results should contain "Kimchi"
And the search results should contain "Our story"
But the search results should not contain "Checkout"
Then the search results should not contain "Gift card"
```

Pattern: `/^(?:the )?search results should( not)* contain "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/squarespace-step-definitions/then-the-search-results-should-contain

### Then the search should find 2 results

Assert the search found a given number of results (the first page of results; Squarespace loads more with a "See more" button).

```gherkin
Then the search should find 2 results
And the search should find 1 result
Then the search should find 5 results
Then search should find 0 results
And the search should find 10 results
```

Pattern: `/^(?:the )?search should find (\d+) results?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/squarespace-step-definitions/then-the-search-should-find-2-results

### Then the search should find no results

Assert the search page tells that nothing matched ("Your search did not match any results.").

```gherkin
Then the search should find no results
And the search should find no results
But the search should find no results
Then search should find no results
And I should find no results
```

Pattern: `/^(?:(?:the )?search should find|(?:I |we )*should find) no results$/`

Docs: https://webship.co/docs/webship-js/2.0.x/squarespace-step-definitions/then-the-search-should-find-no-results

### When I fill in the form field "Email" with "info@webship.co"

Fill a text, email or message field of the Squarespace form block, found by its label. A "Name" field is two fields: "First Name" and "Last Name".

```gherkin
When I fill in the form field "Email" with "info@webship.co"
When I fill in the form field "First Name" with "Jane"
And I fill in the form field "Message" with "Hello there"
When we fill in the form field "Last Name" with "Doe"
When fill in the form field "Subject" with "Question about an order"
```

Pattern: `/^(I |we )*fill in the form field "([^"]*)" with "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/squarespace-step-definitions/when-i-fill-in-the-form-field-with

### When I choose "Press inquiry" for the form field "Inquiry"

Choose an option of a dropdown field of the Squarespace form block, by the option text.

```gherkin
When I choose "Press inquiry" for the form field "Inquiry"
When we choose "Customer service" for the form field "Inquiry"
And I choose "Stockist inquiry" for the form field "Inquiry"
When choose "Other" for the form field "Topic"
And we choose "France" for the form field "Country"
```

Pattern: `/^(I |we )*choose "([^"]*)" for the form field "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/squarespace-step-definitions/when-i-choose-for-the-form-field

### When I submit the form

Submit the Squarespace form block and settle, so the errors or the confirmation have a chance to appear. The form is posted to Squarespace, which stores the submission: do not use this on a site you do not own.

```gherkin
When I submit the form
When we submit the form
And I submit the form
When I submit the form
And we submit the form
```

Pattern: `/^(I |we )*submit the form$/`

Docs: https://webship.co/docs/webship-js/2.0.x/squarespace-step-definitions/when-i-submit-the-form

### Then the form should show an error for the field "Email"

Assert a field of the Squarespace form block does (or does not) show an error. After a failed submission the field has `aria-invalid="true"` and an error message.

```gherkin
Then the form should show an error for the field "Email"
And the form should show an error for the field "Message"
And the form should show an error for the field "First Name"
But the form should not show an error for the field "Email"
And the form should not show an error for the field "Inquiry"
```

Pattern: `/^(?:the )?form should( not)* show an error for the field "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/squarespace-step-definitions/then-the-form-should-show-an-error-for-the-field

### Then the form should show the error "Email is required."

Assert the Squarespace form block shows (or does not show) an error message with exactly this text, such as "Email is required.".

```gherkin
Then the form should show the error "Email is required."
And the form should show the error "Message is required."
And the form should show the error "First Name is required."
But the form should not show the error "Email is required."
And the form should not show the error "Inquiry is required."
```

Pattern: `/^(?:the )?form should( not)* show the error "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/squarespace-step-definitions/then-the-form-should-show-the-error

### Then the form should show the submitted confirmation

Assert the Squarespace form block does (or does not) show its confirmation after a submission. The text is the one set in the form's storage settings.

```gherkin
Then the form should show the submitted confirmation
And the form should show the submitted confirmation
Then the form should not show the submitted confirmation message
Then I should see the form submitted confirmation
And we should not see the form submitted confirmation
```

Pattern: `/^(?:(?:the )?form should( not)* show the submitted confirmation(?: message)?|(?:I |we )*should( not)* see the form submitted confirmation)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/squarespace-step-definitions/then-the-form-should-show-the-submitted-confirmation

### When I fill in the newsletter form field "Email Address" with "subscriber@example.com"

Fill the field of the newsletter block, found by its label.

```gherkin
When I fill in the newsletter form field "Email Address" with "subscriber@example.com"
When we fill in the newsletter form field "Email Address" with "info@webship.co"
And I fill in the newsletter form field "Email" with "not-an-address"
When fill in the newsletter form field "Email Address" with ""
And we fill in the newsletter form field "Name" with "Jane"
```

Pattern: `/^(I |we )*fill in the newsletter form field "([^"]*)" with "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/squarespace-step-definitions/when-i-fill-in-the-newsletter-form-field-with

### When I submit the newsletter form

Submit the newsletter block. An empty or wrong email address is stopped in the browser; a good one is sent to the site's mailing list storage.

```gherkin
When I submit the newsletter form
When we submit the newsletter form
And I submit the newsletter form
When submit the newsletter form
And we submit the newsletter form
```

Pattern: `/^(I |we )*submit the newsletter form$/`

Docs: https://webship.co/docs/webship-js/2.0.x/squarespace-step-definitions/when-i-submit-the-newsletter-form

### Then the newsletter form should show an error for the field "Email Address"

Assert a field of the newsletter block does (or does not) show an error.

```gherkin
Then the newsletter form should show an error for the field "Email Address"
And the newsletter form should show an error for the field "Email Address"
But the newsletter form should not show an error for the field "Email Address"
Then the newsletter form should show an error for the field "Email"
And the newsletter form should not show an error for the field "Name"
```

Pattern: `/^(?:the )?newsletter form should( not)* show an error for the field "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/squarespace-step-definitions/then-the-newsletter-form-should-show-an-error-for-the-field

### Then the newsletter form should show the error "Email Address is required."

Assert the newsletter block shows (or does not show) an error message with exactly this text, such as "Email Address is required.".

```gherkin
Then the newsletter form should show the error "Email Address is required."
And the newsletter form should show the error "Email Address is required."
But the newsletter form should not show the error "Email Address is required."
Then the newsletter form should show the error "Email Address is not valid."
And the newsletter form should not show the error "Name is required."
```

Pattern: `/^(?:the )?newsletter form should( not)* show the error "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/squarespace-step-definitions/then-the-newsletter-form-should-show-the-error

### Then the newsletter form should show the submitted confirmation

Assert the newsletter block does (or does not) show its thank-you text after a sign-up.

```gherkin
Then the newsletter form should show the submitted confirmation
And the newsletter form should show the submitted confirmation message
But the newsletter form should not show the submitted confirmation
Then the newsletter form should not show the submitted confirmation message
And the newsletter form should show the submitted confirmation
```

Pattern: `/^(?:the )?newsletter form should( not)* show the submitted confirmation(?: message)?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/squarespace-step-definitions/then-the-newsletter-form-should-show-the-submitted-confirmation

### Then the site navigation should contain "Shop"

Assert the header navigation contains (or does not contain) a page link with the given label. The label is compared after collapsing whitespace and is case sensitive, as written in the page. The links of the header, the folder dropdowns and the burger menu all count, so a template that keeps its navigation only in the burger menu works too.

```gherkin
Then the site navigation should contain "Shop"
And the site navigation should contain "About"
And the main navigation should contain "Blog"
But the site navigation should not contain "Checkout"
Then the navigation should contain "Contact"
```

Pattern: `/^(?:the )?(?:site |main )?navigation should( not)* contain "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/squarespace-step-definitions/then-the-site-navigation-should-contain

### Then "News" should be the current navigation item

Assert a navigation item is (or is not) marked as the current page. 7.1 puts `header-nav-item--active` on the item and `aria-current="page"` on its link; a folder is also marked when one of its pages is current. 7.0 puts `Header-nav-item--active` on the link. A page that is not in the navigation (often the home page) marks no item.

```gherkin
Then "News" should be the current navigation item
And "About" should be the current navigation item
And "Contact" should be the current navigation item
But "Blog" should not be the current navigation item
Then "Shop" should be the current navigation item
```

Pattern: `/^"([^"]*)" should( not)* be the current navigation item$/`

Docs: https://webship.co/docs/webship-js/2.0.x/squarespace-step-definitions/then-should-be-the-current-navigation-item

### Then the desktop navigation should be visible

Assert the header navigation is (or is not) shown: at least one navigation item is visible. At a mobile breakpoint the items are hidden behind the burger button, and some templates keep all items in the burger menu on every viewport.

```gherkin
Then the desktop navigation should be visible
And the site navigation should be visible
Then the main navigation should not be visible
And the desktop site navigation should be visible
But the desktop navigation should not be visible
```

Pattern: `/^(?:the )?(?:desktop navigation|main navigation|desktop site navigation|site navigation) should( not)* be visible$/`

Docs: https://webship.co/docs/webship-js/2.0.x/squarespace-step-definitions/then-the-desktop-navigation-should-be-visible

### Then the mobile navigation toggle should be visible

Assert the mobile menu button (the "burger") is, or is not, visible. It is shown at a mobile breakpoint and hidden on desktop, on templates that use the header navigation there.

```gherkin
Then the mobile navigation toggle should be visible
And the mobile navigation toggle should be visible
Then the mobile menu toggle should not be visible
Then the mobile navigation toggle button should be visible
And the mobile menu toggle button should be visible
```

Pattern: `/^(?:the )?mobile (?:navigation toggle|menu toggle)(?: button)? should( not)* be visible$/`

Docs: https://webship.co/docs/webship-js/2.0.x/squarespace-step-definitions/then-the-mobile-navigation-toggle-should-be-visible

### When I open the mobile menu

Open the mobile menu with the burger button and wait until the template reports it open. Does nothing when the menu is already open.

```gherkin
When I open the mobile menu
When we open the mobile menu
When I open the mobile navigation menu
When open the mobile menu
And I open the mobile navigation menu
```

Pattern: `/^(I |we )*open the mobile (?:navigation )?menu$/`

Docs: https://webship.co/docs/webship-js/2.0.x/squarespace-step-definitions/when-i-open-the-mobile-menu

### When I close the mobile menu

Close the mobile menu: the burger button toggles it on 7.1, the close button does on 7.0. Does nothing when the menu is already closed.

```gherkin
When I close the mobile menu
When we close the mobile menu
When I close the mobile navigation menu
When close the mobile menu
And I close the mobile navigation menu
```

Pattern: `/^(I |we )*close the mobile (?:navigation )?menu$/`

Docs: https://webship.co/docs/webship-js/2.0.x/squarespace-step-definitions/when-i-close-the-mobile-menu

### Then the mobile menu should be open

Assert the mobile menu is (or is not) open. The state is the class the template puts on the page body (`header--menu-open` on 7.1, `is-mobile-overlay-active` on 7.0).

```gherkin
Then the mobile menu should be open
And the mobile menu should be open
Then the mobile navigation menu should be open
But the mobile menu should not be open
Then the mobile navigation menu should not be open
```

Pattern: `/^(?:the )?mobile (?:navigation )?menu should( not)* be open$/`

Docs: https://webship.co/docs/webship-js/2.0.x/squarespace-step-definitions/then-the-mobile-menu-should-be-open

### Then the mobile menu should contain "News"

Assert the open mobile menu contains (or does not contain) a page link with the given label. Open the menu first.

```gherkin
Then the mobile menu should contain "News"
And the mobile menu should contain "Read Me"
And the mobile navigation menu should contain "About"
But the mobile menu should not contain "Checkout"
Then the mobile menu should contain "Contact"
```

Pattern: `/^(?:the )?mobile (?:navigation )?menu should( not)* contain "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/squarespace-step-definitions/then-the-mobile-menu-should-contain

### When I open the "About" navigation folder

Open a navigation folder, a header item that holds a list of pages. On desktop this clicks the folder button in the header; in the open burger menu it follows the folder link.

```gherkin
When I open the "About" navigation folder
When we open the "About" navigation folder
And I open the "Shop" navigation folder
When open the "Services" navigation folder
And we open the "Resources" navigation folder
```

Pattern: `/^(I |we )*open the "([^"]*)" navigation folder$/`

Docs: https://webship.co/docs/webship-js/2.0.x/squarespace-step-definitions/when-i-open-the-navigation-folder

### Then the "About" navigation folder should contain "Contact"

Assert a navigation folder holds (or does not hold) a page link with the given label. The dropdown does not need to be open.

```gherkin
Then the "About" navigation folder should contain "Contact"
And the "About" navigation folder should contain "Projects"
And the "About" navigation folder should contain "Partners"
But the "About" navigation folder should not contain "News"
Then the "Resources" navigation folder should contain "Guides"
```

Pattern: `/^(?:the )?"([^"]*)" navigation folder should( not)* contain "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/squarespace-step-definitions/then-the-navigation-folder-should-contain

### Then the hero title should be "Starts With You"

Assert the page's hero title is (or is not) the given text. The hero title is the first level-one heading of the page content; headings in the header, the footer and in list items (blog posts, products) are left out. The text is compared after collapsing whitespace and is case sensitive.

```gherkin
Then the hero title should be "Starts With You"
And the hero title should be "Contact"
Then the hero title should be "Scents in every shape"
But the hero title should not be "Journal"
Then hero title should be "Welcome"
```

Pattern: `/^(?:the )?hero title should( not)* be "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/squarespace-step-definitions/then-the-hero-title-should-be

### Then the hero call-to-action button should link to "/take-action"

Assert the page's first button (a Squarespace button block) does, or does not, link to the given address. The address is compared as written in the markup, so a relative link is "/shop" and not the full URL.

```gherkin
Then the hero call-to-action button should link to "/take-action"
And the hero call-to-action button should link to "/contact"
Then the hero call-to-action button should not link to "/about"
Then the hero CTA should link to "/news"
Then hero call-to-action button should link to "/"
```

Pattern: `/^(?:the )?hero (?:call-to-action button|CTA) should( not)* link to "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/squarespace-step-definitions/then-the-hero-call-to-action-button-should-link-to

### Then the site footer should be visible

Assert the site footer is (or is not) visible on the page.

```gherkin
Then the site footer should be visible
And the site footer should be visible
Then I should see the site footer
Then the footer should not be visible
And we should see the footer
```

Pattern: `/^(?:(?:the )?(?:site )?footer should( not)* be visible|(?:I |we )*should( not)* see the (?:site )?footer)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/squarespace-step-definitions/then-the-site-footer-should-be-visible

### Then the footer should show a copyright notice

Assert the footer does (or does not) contain a copyright notice: the "©" sign, "(c)" or the word "copyright". Squarespace adds no copyright line of its own; the site owner writes it in a footer text block.

```gherkin
Then the footer should show a copyright notice
And the footer should show a copyright notice
Then the site footer should show a copyright notice
And the footer should not display a copyright notice
Then the footer should show a copyright
```

Pattern: `/^(?:the )?(?:site )?footer should( not)* (?:show|display) a copyright(?: notice)?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/squarespace-step-definitions/then-the-footer-should-show-a-copyright-notice

### Then the footer navigation should contain "Contact"

Assert the footer holds (or does not hold) a link with the given label. Links in text blocks, button blocks and social icons (matched by their aria-label) count.

```gherkin
Then the footer navigation should contain "Contact"
And the footer navigation should contain "Shipping & Returns"
Then the footer navigation should contain "Instagram"
But the footer navigation should not contain "Checkout"
And footer navigation should contain "Privacy"
```

Pattern: `/^(?:the )?footer navigation should( not)* contain "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/squarespace-step-definitions/then-the-footer-navigation-should-contain

### Then the site should use version "7.1"

Assert which generation of the platform the site runs on, read from `Static.SQUARESPACE_CONTEXT.templateVersion`: "7.1" or "7.0".

```gherkin
Then the site should use version "7.1"
And the site should use version "7.1"
Then the site should not use version "7.0"
Then the site should use version "7.0"
But the site should not use version "7.1"
```

Pattern: `/^(?:the )?site should( not)* use version "(7\.0|7\.1)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/squarespace-step-definitions/then-the-site-should-use-version

### Then the site title should be "Bailard Foundation"

Assert the site title, as set in the Squarespace site settings and read from `Static.SQUARESPACE_CONTEXT.website.siteTitle`. It can differ from the title of the page.

```gherkin
Then the site title should be "Bailard Foundation"
And the site title should be "SOONY CANDLE"
Then the site title should be "Brine"
But the site title should not be "Untitled"
And site title should be "Hester"
```

Pattern: `/^(?:the )?site title should( not)* be "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/squarespace-step-definitions/then-the-site-title-should-be

### Then the site language should be "en-US"

Assert the site language, as set in the Squarespace site settings and read from `Static.SQUARESPACE_CONTEXT.website.language` (for example "en-US").

```gherkin
Then the site language should be "en-US"
And the site language should be "en-US"
Then the site language should be "fr-FR"
But the site language should not be "de-DE"
And site language should be "en-GB"
```

Pattern: `/^(?:the )?site language should( not)* be "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/squarespace-step-definitions/then-the-site-language-should-be

### Then the shop should list 6 products

Assert the shop lists a given number of products. The count is polled for the wait budget, so a grid that is still rendering is waited for.

```gherkin
Then the shop should list 6 products
And the shop should list 1 product
Then the shop should list 3 products
Then shop should list 0 products
And the shop should list 10 products
```

Pattern: `/^(?:the )?shop should list (\d+) products?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/squarespace-step-definitions/then-the-shop-should-list-6-products

### Then the shop should list the product "Genuine Gemini"

Assert the shop list shows (or does not show) a product with the given title. The title is compared exactly, after collapsing whitespace.

```gherkin
Then the shop should list the product "Genuine Gemini"
And the shop should list the product "Ceramic Mug"
And the shop should list the product "Kimchi"
But the shop should not list the product "Gift card"
Then the shop should not list the product "Sold out candle"
```

Pattern: `/^(?:the )?shop should( not)* list the product "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/squarespace-step-definitions/then-the-shop-should-list-the-product

### When I open the product "Genuine Gemini"

Open a product from the shop list by its title.

```gherkin
When I open the product "Genuine Gemini"
When we open the product "Ceramic Mug"
And I open the product "Kimchi"
When open the product "Linen Tote Bag"
And we open the product "Oak Cutting Board"
```

Pattern: `/^(I |we )*open the product "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/squarespace-step-definitions/when-i-open-the-product

### Then the product title should be "Genuine Gemini"

Assert the product page shows (or does not show) the given title.

```gherkin
Then the product title should be "Genuine Gemini"
And the product title should be "Ceramic Mug"
And the product title should be "Kimchi"
But the product title should not be "Linen Tote Bag"
Then product title should be "Oak Cutting Board"
```

Pattern: `/^(?:the )?product title should( not)* be "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/squarespace-step-definitions/then-the-product-title-should-be

### Then the product price should be "$25.00"

Assert the product page shows (or does not show) the given price, as the page writes it, with the currency sign.

```gherkin
Then the product price should be "$25.00"
And the product price should be "$24.00"
And the product price should be "£18.00"
But the product price should not be "$0.00"
Then product price should be "€12.50"
```

Pattern: `/^(?:the )?product price should( not)* be "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/squarespace-step-definitions/then-the-product-price-should-be

### When I set the product quantity to 2

Set the quantity on the product page.

```gherkin
When I set the product quantity to 2
When we set the product quantity to 3
And I set the product quantity to 1
When set the product quantity to 5
And we set the product quantity to 10
```

Pattern: `/^(I |we )*set the product quantity to (\d+)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/squarespace-step-definitions/when-i-set-the-product-quantity-to-2

### When I add the product "Genuine Gemini" to the cart

Add the product to the cart, by its title. On the product page of that product the button is clicked; on the shop list the product is opened first. The cart count updates when the request is done, so follow with a cart count step.

```gherkin
When I add the product "Genuine Gemini" to the cart
When we add the product "Ceramic Mug" to the cart
And I add the product "Kimchi" to the cart
When add the product "Linen Tote Bag" to the cart
And we add the product "Oak Cutting Board" to the cart
```

Pattern: `/^(I |we )*add the product "([^"]*)" to the cart$/`

Docs: https://webship.co/docs/webship-js/2.0.x/squarespace-step-definitions/when-i-add-the-product-to-the-cart

### When I add the product to the cart

Add the product of the current product page to the cart.

```gherkin
When I add the product to the cart
When we add the product to the cart
And I add the product to the cart
When add the product to the cart
And we add the product to the cart
```

Pattern: `/^(I |we )*add the product to the cart$/`

Docs: https://webship.co/docs/webship-js/2.0.x/squarespace-step-definitions/when-i-add-the-product-to-the-cart-2

### When I open the cart

Open the cart with the cart link of the header (the cart page, /cart).

```gherkin
When I open the cart
When we open the cart
And I open the cart
When open the cart
And we open the cart
```

Pattern: `/^(I |we )*open the cart$/`

Docs: https://webship.co/docs/webship-js/2.0.x/squarespace-step-definitions/when-i-open-the-cart

### Then the cart should contain 1 item

Assert the cart count in the header equals the given number. The count is polled for the wait budget, since it updates after the add-to-cart request is done. A site that hides the count of an empty cart counts as 0.

```gherkin
Then the cart should contain 1 item
And the cart should contain 2 items
Then the cart should contain 0 items
Then cart should contain 3 items
And the cart should contain 1 item
```

Pattern: `/^(?:the )?cart should contain (\d+) items?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/squarespace-step-definitions/then-the-cart-should-contain-1-item

### Given the announcement bar is switched on with the text "Free shipping on orders over 50" linking to "/news"

Switch the announcement bar on in the browser, with a text and a link.

```gherkin
Given the announcement bar is switched on with the text "Free shipping on orders over 50" linking to "/news"
Given the announcement bar is switched on with the text "Closed on Monday" linking to "/contact"
And the announcement bar is switched on with the text "New collection" linking to "/shop"
Given the announcement bar is switched on with the text "Welcome" linking to "/"
And the announcement bar is switched on with the text "Sale" linking to "/sale"
```

Pattern: `/^the announcement bar is switched on with the text "([^"]*)" linking to "([^"]*)"$/`

### Given the cookie banner is switched on with the text "We use cookies to improve your experience."

Switch the cookie banner on in the browser, with a text, an accept and a decline button.

```gherkin
Given the cookie banner is switched on with the text "We use cookies to improve your experience."
Given the cookie banner is switched on with the text "This site uses cookies."
And the cookie banner is switched on with the text "Cookies help us run the site."
Given the cookie banner is switched on with the text "Accept our cookies?"
And the cookie banner is switched on with the text "We value your privacy."
```

Pattern: `/^the cookie banner is switched on with the text "([^"]*)"$/`
