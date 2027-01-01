# @webship-js/hubspot-cms-steps

> Source: @webship-js/hubspot-cms-steps 2.2.7 (npm, MIT), https://github.com/webship/hubspot-cms-steps. Generated 2027-01-01 by scripts/refresh-knowledge.sh.

## Contents

- Then the blog should list at least 1 post
- When I open the blog post titled "Why BDD testing matters for marketing sites"
- When I go to page 2 of the blog
- Then the blog should have pagination
- Then the blog should have the tag "Testing"
- When I open the blog tag "Testing"
- Then the blog post should be written by "Jane Doe"
- When I accept the cookie banner
- When I decline the cookie banner
- When I dismiss the cookie banner
- Then the cookie banner should be visible
- Then the cookie consent should be accepted
- Given the cookie consent is accepted
- Then the page should have a form
- Then the form should have a field "email"
- When I fill in the form field "email" with "jane@example.com"
- When I tick the form checkbox "I agree to receive other communications"
- When I submit the form
- Then the form field "email" should be required
- Then the form field "email" should show an error
- Then the form should show an error
- Then the form should show a success message
- Then the menu should have a link labeled "Pricing"
- Then the menu link "Pricing" should link to "/pricing"
- Then the menu item "Services" should have a submenu link "Google Ads Management"
- When I open the menu item "Services"
- When I click the menu link "Pricing"
- Then the menu link "Pricing" should be active
- When I click the CTA "See Pricing"
- Then the CTA "Get Started" should be visible
- Then the CTA "See Pricing" should link to "/pricing"
- Then the page should have a site search
- When I search the site for "pricing"
- Then the search results should list at least 1 result
- Then the search should find no results
- Then the search results should include "Pricing"
- When I open the search result "Pricing"
- Then the page should be a website page
- Then the page generator should be "HubSpot"
- Then the tracking code should be installed
- Then the chat widget should be present
- Then the page should have a meetings embed
- Then the page should have a language switcher
- Then the page should be available in the language "de"
- When I switch the language to "de"
- Then the page should have the canonical address "/pricing"
- Then the page should be hidden from search engines

webship-js step pack for websites built on HubSpot CMS: forms and validation, CTAs, menus, cookie consent, blog listings, site search, languages, tracking code and page meta.

- Install: `npm install --save-dev @webship-js/hubspot-cms-steps`
- npm: https://www.npmjs.com/package/@webship-js/hubspot-cms-steps
- Source: https://github.com/webship/hubspot-cms-steps
- Docs: https://webship.co/docs/webship-js/2.0.x/hubspot-cms-step-definitions
- Load it: add `'node_modules/@webship-js/hubspot-cms-steps/tests/step-definitions/*.steps.js'` to `require` in cucumber.js, after the webship-js steps (the pack's README has the details).

## Steps (47)

### Then the blog should list at least 1 post

Assert the blog listing shows at least N posts. The posts are counted by their links (see the top of this file), and the count is polled for the wait budget, so a listing that is still rendering is waited for.

```gherkin
Then the blog should list at least 1 post
Then the blog should list at least 3 posts
And the blog should list at least 2 posts
Then blog should list at least 3 posts
Then the blog should list at least 1 posts
```

Pattern: `/^(?:the )?blog should list at least (\d+) posts?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/hubspot-cms-step-definitions/then-the-blog-should-list-at-least-1-post

### When I open the blog post titled "Why BDD testing matters for marketing sites"

Open a blog post from the listing by its title: the text, aria-label, title or image alt of its link.

```gherkin
When I open the blog post titled "Why BDD testing matters for marketing sites"
When I open the blog post titled "5 tips for testing a marketing site"
And I open the blog post titled "Automating website QA with webship-js"
When we open the blog post titled "5 tips for testing a marketing site"
And open the blog post titled "Why BDD testing matters for marketing sites"
```

Pattern: `/^(I |we )*open the blog post titled "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/hubspot-cms-step-definitions/when-i-open-the-blog-post-titled

### When I go to page 2 of the blog

Go to a numbered page of the blog listing, through its link (`/page/2`).

```gherkin
When I go to page 2 of the blog
And I go to page 3 of the blog
When we go to page 2 of the blog
And go to page 2 of the blog
When I go to page 1 of the blog
```

Pattern: `/^(I |we )*go to page (\d+) of the blog$/`

Docs: https://webship.co/docs/webship-js/2.0.x/hubspot-cms-step-definitions/when-i-go-to-page-2-of-the-blog

### Then the blog should have pagination

Assert the blog listing does (or does not) have pagination: a link to the second page (`/page/2`).

```gherkin
Then the blog should have pagination
And the blog should have pagination
Then the blog should not have pagination
But the blog should not have pagination
Then blog should have pagination
```

Pattern: `/^(?:the )?blog should( not)* have pagination$/`

Docs: https://webship.co/docs/webship-js/2.0.x/hubspot-cms-step-definitions/then-the-blog-should-have-pagination

### Then the blog should have the tag "Testing"

Assert the blog page does (or does not) show a tag, as a link to its listing (`/<blog>/tag/<tag>`): the tag filter of a listing, or the tags of a post.

```gherkin
Then the blog should have the tag "Testing"
And the blog should have the tag "Websites"
Then the blog post should be tagged "Testing"
But the blog post should not be tagged "Marketing"
Then blog should not have the tag "Finance"
```

Pattern: `/^(?:the )?blog(?: post)? should( not)* (?:have the tag|be tagged) "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/hubspot-cms-step-definitions/then-the-blog-should-have-the-tag

### When I open the blog tag "Testing"

Open a tag's listing from a blog page, through its link.

```gherkin
When I open the blog tag "Testing"
And I open the blog tag "Websites"
When we open the blog tag "Automation"
And open the blog tag "Marketing"
When I open the blog tag "Testing"
```

Pattern: `/^(I |we )*open the blog tag "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/hubspot-cms-step-definitions/when-i-open-the-blog-tag

### Then the blog post should be written by "Jane Doe"

Assert the blog post does (or does not) name an author, as a link to the author's listing (`/<blog>/author/<author>`).

```gherkin
Then the blog post should be written by "Jane Doe"
And the blog post should be written by "John Roe"
Then the blog should be written by "Jane Doe"
But the blog post should not be written by "John Roe"
Then blog post should be written by "Jane Doe"
```

Pattern: `/^(?:the )?blog(?: post)? should( not)* be written by "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/hubspot-cms-step-definitions/then-the-blog-post-should-be-written-by

### When I accept the cookie banner

Accept the HubSpot cookie consent banner.

```gherkin
When I accept the cookie banner
And I accept the cookie banner
When we accept the cookie banner
And accept the cookie banner
When I accept the cookie banner
```

Pattern: `/^(I |we )*accept the cookie banner$/`

Docs: https://webship.co/docs/webship-js/2.0.x/hubspot-cms-step-definitions/when-i-accept-the-cookie-banner

### When I decline the cookie banner

Decline the HubSpot cookie consent banner.

```gherkin
When I decline the cookie banner
And I decline the cookie banner
When we decline the cookie banner
And decline the cookie banner
When I decline the cookie banner
```

Pattern: `/^(I |we )*decline the cookie banner$/`

Docs: https://webship.co/docs/webship-js/2.0.x/hubspot-cms-step-definitions/when-i-decline-the-cookie-banner

### When I dismiss the cookie banner

Dismiss the HubSpot cookie banner with its close button (the "x" some banners show), which closes the banner without choosing.

```gherkin
When I dismiss the cookie banner
And I dismiss the cookie banner
When we dismiss the cookie banner
And dismiss the cookie banner
When I dismiss the cookie banner
```

Pattern: `/^(I |we )*dismiss the cookie banner$/`

Docs: https://webship.co/docs/webship-js/2.0.x/hubspot-cms-step-definitions/when-i-dismiss-the-cookie-banner

### Then the cookie banner should be visible

Assert the HubSpot cookie banner is (or is not) visible. The negative form passes when the banner was answered (it stays in the page, hidden) or is absent.

```gherkin
Then the cookie banner should be visible
Then the cookie banner should not be visible
And the cookie banner should be visible
But the cookie banner should not be visible
Then I should see the cookie banner
```

Pattern: `/^(?:(?:the )?cookie banner should( not)* be visible|(?:I |we )*should( not)* see the cookie banner)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/hubspot-cms-step-definitions/then-the-cookie-banner-should-be-visible

### Then the cookie consent should be accepted

Assert the saved cookie consent: accepted (every category true), declined (every category false) or saved (a choice was made, whichever it was). It reads the cookie `__hs_cookie_cat_pref`.

```gherkin
Then the cookie consent should be accepted
And the cookie consent should be declined
Then the cookie consent should be saved
But the cookie consent should not be saved
Then cookie consent should not be accepted
```

Pattern: `/^(?:the )?cookie consent should( not)* be (accepted|declined|saved)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/hubspot-cms-step-definitions/then-the-cookie-consent-should-be-accepted

### Given the cookie consent is accepted

Start a scenario with the cookie consent already answered, so the banner does not show: it sets the cookie `__hs_cookie_cat_pref` for the site. Use it before the page is opened.

```gherkin
Given the cookie consent is accepted
And the cookie consent is declined
Given the cookie consent is accepted
And the cookie consent is declined
Given cookie consent is accepted
```

Pattern: `/^(?:the )?cookie consent is (accepted|declined)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/hubspot-cms-step-definitions/given-the-cookie-consent-is-accepted

### Then the page should have a form

Assert the page does (or does not) carry a HubSpot form: a legacy `form.hs-form` or a form of the new editor, in the page or in an iframe.

```gherkin
Then the page should have a form
And the page should have a form
Then this page should have a form
But the page should not have a form
Then page should not have a form
```

Pattern: `/^(?:the |this )?page should( not)* have a form$/`

Docs: https://webship.co/docs/webship-js/2.0.x/hubspot-cms-step-definitions/then-the-page-should-have-a-form

### Then the form should have a field "email"

Assert the HubSpot form does (or does not) have a field, found by its internal property name, its label or its placeholder.

```gherkin
Then the form should have a field "email"
And the form should have a field "firstname"
Then the form should have a field "Company name"
But the form should not have a field "fax"
Then the form should not have a field "password"
```

Pattern: `/^(?:the )?form should( not)* have a field "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/hubspot-cms-step-definitions/then-the-form-should-have-a-field

### When I fill in the form field "email" with "jane@example.com"

Fill a field of the HubSpot form with a value. The field is found by its internal property name, its label or its placeholder; a select takes the visible option text (or the option value). The form the field is in is the one the next form step works in.

```gherkin
When I fill in the form field "email" with "jane@example.com"
When I fill in the form field "firstname" with "Jane"
And I fill in the form field "lastname" with "Doe"
And fill in the form field "message" with "Please call me back"
When we fill in the form field "country" with "Jordan"
```

Pattern: `/^(I |we )*fill in the form field "([^"]*)" with "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/hubspot-cms-step-definitions/when-i-fill-in-the-form-field-with

### When I tick the form checkbox "I agree to receive other communications"

Tick (check) or untick (uncheck) a checkbox of the HubSpot form, found by its internal name or its label, such as the consent to communications.

```gherkin
When I tick the form checkbox "I agree to receive other communications"
And I tick the form checkbox "LEGAL_CONSENT.subscription_type_1"
When we untick the form checkbox "I agree to receive other communications"
And check the form checkbox "I agree to the privacy policy"
When I uncheck the form checkbox "I agree to the privacy policy"
```

Pattern: `/^(I |we )*(tick|untick|check|uncheck) the form checkbox "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/hubspot-cms-step-definitions/when-i-tick-the-form-checkbox

### When I submit the form

Submit the HubSpot form (the one the last form step worked in, else the first visible one) and wait for the page to settle, so the response has a chance to replace the form with its thank-you message or its errors.

```gherkin
When I submit the form
And I submit the form
When we submit the form
And submit the form
When I submit the form
```

Pattern: `/^(I |we )*submit the form$/`

Docs: https://webship.co/docs/webship-js/2.0.x/hubspot-cms-step-definitions/when-i-submit-the-form

### Then the form field "email" should be required

Assert a field of the HubSpot form is (or is not) required: the input has `required`, or its label carries the required marker (`.hs-form-required`).

```gherkin
Then the form field "email" should be required
And the form field "firstname" should be required
Then the form field "message" should not be required
But the form field "phone" should not be required
Then form field "email" should be required
```

Pattern: `/^(?:the )?form field "([^"]*)" should( not)* be required$/`

Docs: https://webship.co/docs/webship-js/2.0.x/hubspot-cms-step-definitions/then-the-form-field-should-be-required

### Then the form field "email" should show an error

Assert a field of the HubSpot form does (or does not) show a validation error, optionally containing the given text (`ul.hs-error-msgs` after the field, or an input marked `invalid`). Submit the form first.

```gherkin
Then the form field "email" should show an error
And the form field "email" should show an error containing "required"
Then the form field "firstname" should show an error containing "Please complete this required field."
But the form field "message" should not show an error
Then form field "email" should not show an error
```

Pattern: `/^(?:the )?form field "([^"]*)" should( not)* show an error(?: containing "([^"]*)")?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/hubspot-cms-step-definitions/then-the-form-field-should-show-an-error

### Then the form should show an error

Assert the HubSpot form does (or does not) show an error message, optionally containing the given text: a field error or the message for the whole form ("Please complete all required fields."). Submit the form first.

```gherkin
Then the form should show an error
And the form should show an error containing "required"
Then the form should show an error containing "Please complete all required fields."
But the form should not show an error
Then form should not show an error containing "required"
```

Pattern: `/^(?:the )?form should( not)* show an error(?: containing "([^"]*)")?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/hubspot-cms-step-definitions/then-the-form-should-show-an-error

### Then the form should show a success message

Assert the HubSpot form's success ("thank you") message is (or is not) visible, optionally containing the given text. A form set to redirect leaves the page instead; assert the new address with "I should be on ...".

```gherkin
Then the form should show a success message
Then the form should show a success message containing "Thanks"
And the form should show a success message containing "received your message"
But the form should not show a success message
Then the form should not show a success message containing "error"
```

Pattern: `/^(?:the )?form should( not)* show a success message(?: containing "([^"]*)")?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/hubspot-cms-step-definitions/then-the-form-should-show-a-success-message

### Then the menu should have a link labeled "Pricing"

Assert the menu does (or does not) have a link with the given label. The label is the whole text of the link, as it is written in the menu settings.

```gherkin
Then the menu should have a link labeled "Pricing"
Then the menu should have a link labeled "Blog"
And the menu should have a link labeled "Contact"
But the menu should not have a link labeled "Checkout"
Then menu should have a link labelled "Home"
```

Pattern: `/^(?:the )?menu should( not)* have a link labell?ed "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/hubspot-cms-step-definitions/then-the-menu-should-have-a-link-labeled

### Then the menu link "Pricing" should link to "/pricing"

Assert a menu link does (or does not) lead to the given address, written as a path ("/pricing") or a full address.

```gherkin
Then the menu link "Pricing" should link to "/pricing"
And the menu link "Blog" should link to "/blog"
Then the menu link "Contact" should link to "https://example.com/contact"
But the menu link "Home" should not link to "/pricing"
Then menu link "About" should link to "/about-us"
```

Pattern: `/^(?:the )?menu link "([^"]*)" should( not)* link to "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/hubspot-cms-step-definitions/then-the-menu-link-should-link-to

### Then the menu item "Services" should have a submenu link "Google Ads Management"

Assert a top-level menu item does (or does not) have a submenu link, in the nested list HubSpot renders (`li.hs-item-has-children > ul`).

```gherkin
Then the menu item "Services" should have a submenu link "Google Ads Management"
And the menu item "Resources" should have a submenu link "Blog"
Then the menu item "Industries" should have a submenu link "Ecommerce"
But the menu item "Pricing" should not have a submenu link "Blog"
Then menu item "Resources" should have a submenu link "Guides"
```

Pattern: `/^(?:the )?menu item "([^"]*)" should( not)* have a submenu link "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/hubspot-cms-step-definitions/then-the-menu-item-should-have-a-submenu-link

### When I open the menu item "Services"

Open a menu item that has a submenu: hover over it (HubSpot's menu opens on hover) and, when the submenu is still closed, click it.

```gherkin
When I open the menu item "Services"
And I open the menu item "Resources"
When we open the menu item "Industries"
And open the menu item "Resources"
When I open the menu item "Services"
```

Pattern: `/^(I |we )*open the menu item "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/hubspot-cms-step-definitions/when-i-open-the-menu-item

### When I click the menu link "Pricing"

Click a menu link by its whole text. A link in a closed submenu is revealed first by hovering over its parent items.

```gherkin
When I click the menu link "Pricing"
And I click the menu link "Contact"
When we click the menu link "Blog"
And click the menu link "Home"
When I click the menu link "Google Ads Management"
```

Pattern: `/^(I |we )*click the menu link "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/hubspot-cms-step-definitions/when-i-click-the-menu-link

### Then the menu link "Pricing" should be active

Assert a menu link is (or is not) the current page: its item has the class `active` (HubSpot's menu module), its link has `aria-current="page"`, or the theme's own active class.

```gherkin
Then the menu link "Pricing" should be active
And the menu link "Home" should be active
Then the menu link "Blog" should be active
But the menu link "Contact" should not be active
Then menu link "About" should not be active
```

Pattern: `/^(?:the )?menu link "([^"]*)" should( not)* be active$/`

Docs: https://webship.co/docs/webship-js/2.0.x/hubspot-cms-step-definitions/then-the-menu-link-should-be-active

### When I click the CTA "See Pricing"

Click a CTA by its label. The click goes through HubSpot's tracking redirect to the CTA's destination, and the step waits for the page to settle.

```gherkin
When I click the CTA "See Pricing"
When I click the CTA "Talk to Sales"
And I click the CTA "Get Started"
When we click the CTA "Start Free Trial"
And click the CTA "Get in Touch"
```

Pattern: `/^(I |we )*click the CTA "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/hubspot-cms-step-definitions/when-i-click-the-cta

### Then the CTA "Get Started" should be visible

Assert a CTA is (or is not) visible on the page.

```gherkin
Then the CTA "Get Started" should be visible
And the CTA "Talk to Sales" should be visible
Then the CTA "Download the guide" should be visible
But the CTA "Start Free Trial" should not be visible
Then CTA "See Pricing" should be visible
```

Pattern: `/^(?:the )?CTA "([^"]*)" should( not)* be visible$/`

Docs: https://webship.co/docs/webship-js/2.0.x/hubspot-cms-step-definitions/then-the-cta-should-be-visible

### Then the CTA "See Pricing" should link to "/pricing"

Assert a CTA does (or does not) lead to the given address, written as a path ("/pricing") or a full address. The destination is the CTA's `cta_dest_link`; its `href` is HubSpot's tracking redirect, so it is only the fallback.

```gherkin
Then the CTA "See Pricing" should link to "/pricing"
Then the CTA "Talk to Sales" should link to "/contact-us"
And the CTA "Get Started" should link to "https://example.com/get-started"
But the CTA "Get in Touch" should not link to "/pricing"
Then CTA "Start Free Trial" should link to "/contact-us"
```

Pattern: `/^(?:the )?CTA "([^"]*)" should( not)* link to "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/hubspot-cms-step-definitions/then-the-cta-should-link-to

### Then the page should have a site search

Assert the page does (or does not) have a site search field.

```gherkin
Then the page should have a site search
And the page should have a site search
Then this page should have a site search
But the page should not have a site search
Then page should not have a site search
```

Pattern: `/^(?:the |this )?page should( not)* have a site search$/`

Docs: https://webship.co/docs/webship-js/2.0.x/hubspot-cms-step-definitions/then-the-page-should-have-a-site-search

### When I search the site for "pricing"

Search the site: type the term into the search field and press Enter, then wait for the results page.

```gherkin
When I search the site for "pricing"
And I search the site for "forms"
When we search the site for "testing"
And search the site for "webship-js"
When I search the site for "zzzzqqq"
```

Pattern: `/^(I |we )*search the site for "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/hubspot-cms-step-definitions/when-i-search-the-site-for

### Then the search results should list at least 1 result

Assert the search results list at least N results.

```gherkin
Then the search results should list at least 1 result
And the search results should list at least 3 results
Then the search results should list at least 2 results
And the search results should list at least 1 results
Then search results should list at least 5 results
```

Pattern: `/^(?:the )?search results should list at least (\d+) results?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/hubspot-cms-step-definitions/then-the-search-results-should-list-at-least-1-result

### Then the search should find no results

Assert the search found nothing: the results page lists no result and says so.

```gherkin
Then the search should find no results
And the search should find no results
And the search should find no results
But the search should find no results
Then search should find no results
```

Pattern: `/^(?:the )?search should find no results$/`

Docs: https://webship.co/docs/webship-js/2.0.x/hubspot-cms-step-definitions/then-the-search-should-find-no-results

### Then the search results should include "Pricing"

Assert the search results do (or do not) include a result whose title contains the text.

```gherkin
Then the search results should include "Pricing"
And the search results should include "5 tips for testing a marketing site"
Then the search results should include "forms"
But the search results should not include "Contact us"
Then search results should not include "Checkout"
```

Pattern: `/^(?:the )?search results should( not)* include "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/hubspot-cms-step-definitions/then-the-search-results-should-include

### When I open the search result "Pricing"

Open a search result by its title.

```gherkin
When I open the search result "Pricing"
And I open the search result "5 tips for testing a marketing site"
When we open the search result "Contact us"
And open the search result "About Acme Analytics"
When I open the search result "Pricing"
```

Pattern: `/^(I |we )*open the search result "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/hubspot-cms-step-definitions/when-i-open-the-search-result

### Then the page should be a website page

Assert the page is (or is not) of a HubSpot kind: a website page, a landing page, a blog listing page or a blog post page. HubSpot marks each with a class (`hs-site-page`, `hs-landing-page`, `hs-blog-listing`, `hs-blog-post`) on the body, whatever the theme.

```gherkin
Then the page should be a website page
Then the page should be a landing page
And the page should be a blog listing page
And this page should be a blog post page
But the page should not be a blog post page
```

Pattern: `/^(?:the |this )?page should( not)* be a (website|landing|blog listing|blog post) page$/`

Docs: https://webship.co/docs/webship-js/2.0.x/hubspot-cms-step-definitions/then-the-page-should-be-a-website-page

### Then the page generator should be "HubSpot"

Assert what the page's generator meta tag says: the whole content ("be"), its start ("start with") or a part of it ("contain"), without regard to case. The name of the generator is a value of the step: every page the platform hosts carries `<meta name="generator" content="HubSpot">`.

```gherkin
Then the page generator should be "HubSpot"
And the page generator should contain "HubSpot"
Then the page generator should start with "Hub"
But the page generator should not be "Another Site Builder"
Then page generator should be "HubSpot"
```

Pattern: `/^(?:the )?page generator should( not)* (be|start with|contain) "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/hubspot-cms-step-definitions/then-the-page-generator-should-be

### Then the tracking code should be installed

Assert the HubSpot tracking code is (or is not) installed on the page, optionally for the given portal (account) id. The tracking code is `script#hs-script-loader`, whose address ends in `<portal id>.js`.

```gherkin
Then the tracking code should be installed
And the tracking code should be installed for portal "213255"
Then the tracking code should be installed
But the tracking code should not be installed
Then the tracking code should be installed for portal "0000000"
```

Pattern: `/^(?:the )?tracking code should( not)* be installed(?: for portal "(\d+)")?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/hubspot-cms-step-definitions/then-the-tracking-code-should-be-installed

### Then the chat widget should be present

Assert the HubSpot chat widget is (or is not) on the page: its container `#hubspot-messages-iframe-container`, which the chat script adds. "Present" means in the page; "visible" means shown to the visitor.

```gherkin
Then the chat widget should be present
And the chat widget should be visible
Then the chat widget should be visible
But the chat widget should not be present
Then chat widget should be present
```

Pattern: `/^(?:the )?chat widget should( not)* be (present|visible)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/hubspot-cms-step-definitions/then-the-chat-widget-should-be-present

### Then the page should have a meetings embed

Assert the page does (or does not) have a HubSpot meetings embed: the `.meetings-iframe-container` with its iframe, optionally for a meetings link (the part of the address after the host, such as "/meetings/jane").

```gherkin
Then the page should have a meetings embed
And the page should have a meetings embed for "/meetings/setup/head-of-growth-call"
Then this page should have a meetings embed
But the page should not have a meetings embed
Then page should have a meetings embed for "/meetings/jane"
```

Pattern: `/^(?:the |this )?page should( not)* have a meetings embed(?: for "([^"]*)")?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/hubspot-cms-step-definitions/then-the-page-should-have-a-meetings-embed

### Then the page should have a language switcher

Assert the page does (or does not) have a language switcher: the language switcher module (`.lang_switcher_class`).

```gherkin
Then the page should have a language switcher
And the page should have a language switcher
Then this page should have a language switcher
But the page should not have a language switcher
Then page should not have a language switcher
```

Pattern: `/^(?:the |this )?page should( not)* have a language switcher$/`

Docs: https://webship.co/docs/webship-js/2.0.x/hubspot-cms-step-definitions/then-the-page-should-have-a-language-switcher

### Then the page should be available in the language "de"

Assert the page is (or is not) available in a language: the page declares an alternate for it in the head (`link rel="alternate" hreflang="de"`).

```gherkin
Then the page should be available in the language "de"
And the page should be available in the language "fr"
Then this page should be available in the language "en"
But the page should not be available in the language "ja"
Then page should not be available in the language "es"
```

Pattern: `/^(?:the |this )?page should( not)* be available in the language "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/hubspot-cms-step-definitions/then-the-page-should-be-available-in-the-language

### When I switch the language to "de"

Switch the page to another language: click the language switcher's link for it when there is a visible one, else open the page's language alternate.

```gherkin
When I switch the language to "de"
And I switch the language to "fr"
When we switch the language to "de"
And switch the language to "en"
When I switch the language to "pt-br"
```

Pattern: `/^(I |we )*switch the language to "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/hubspot-cms-step-definitions/when-i-switch-the-language-to

### Then the page should have the canonical address "/pricing"

Assert the page's canonical address (`link rel="canonical"`) is the given one, written as a path ("/pricing") or a full address.

```gherkin
Then the page should have the canonical address "/pricing"
And the page should have the canonical address "https://example.com/blog"
Then this page should have the canonical address "/"
And the page should have the canonical address "/contact-us"
Then page should have the canonical address "/about-us"
```

Pattern: `/^(?:the |this )?page should have the canonical address "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/hubspot-cms-step-definitions/then-the-page-should-have-the-canonical-address

### Then the page should be hidden from search engines

Assert the page is (or is not) hidden from search engines: HubSpot writes `meta name="robots" content="noindex"` when "Hide this page from search engines" is on.

```gherkin
Then the page should be hidden from search engines
And the page should be hidden from search engines
Then this page should be hidden from search engines
But the page should not be hidden from search engines
Then page should not be hidden from search engines
```

Pattern: `/^(?:the |this )?page should( not)* be hidden from search engines$/`

Docs: https://webship.co/docs/webship-js/2.0.x/hubspot-cms-step-definitions/then-the-page-should-be-hidden-from-search-engines
