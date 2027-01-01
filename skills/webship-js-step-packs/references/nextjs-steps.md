# @webship-js/nextjs-steps

> Source: @webship-js/nextjs-steps 2.0.3 (npm, MIT), https://github.com/webship/nextjs-steps. Generated 2027-01-01 by scripts/refresh-knowledge.sh.

## Contents

- Then I should be on a 404 page
- Then I should be on the default 404 page
- Then the error page should show "Something went wrong!"
- Then the page should not show the details of the error
- Then the development error overlay should be shown
- Then the development error overlay should show "invalid input syntax for type uuid"
- Then the development error overlay should list 2 errors
- Then the development tools should be on the page
- When I send the form with "Create Invoice"
- Then the form should have been sent without a full page reload
- Then the field "Choose customer" should show the error "Please select a customer."
- Then the form should show the message "Missing Fields. Failed to Create Invoice."
- Then the "Log in" button should be busy
- Then the image "Ivy Example's profile picture" should load lazily
- Then the image "logo" should be preloaded
- Then the image "Ivy Example's profile picture" should be optimized
- Then the image "Ivy Example's profile picture" should be served as "image/webp"
- Then the image "Ivy Example's profile picture" should have a width and a height
- Then the image "Ivy Example's profile picture" should have loaded
- When I scroll the image "Oak Example's profile picture" into view
- Given the network is slow
- When I start to go to "/dashboard/invoices"
- Then a part of the page should show its loading state
- Given the server's answers are held back
- When the server's answers come through
- Then the page should be waiting for the server
- When I wait for the page to finish loading
- When I click the link "Invoices" without a full page reload
- When I go back without a full page reload
- Then the page should have a route announcer
- Then the route announcer should announce "Invoices | Acme Dashboard"
- Then the page "/dashboard/invoices" should be prefetched
- When I wait for the page to be ready
- Then I should see a hydrated page
- Then there should be no hydration errors
- Then the site should be served as a production build
- Then the page should be served by the app router
- Then the page should run on the release "16"
- Then the page should be prerendered
- Given I am a logged in user with the "administrator" user
- When I log in as "administrator" with the login form
- When I log in with the email "administrator@example.com" and the password "wrong-password"
- When I fill in the login form as "administrator"
- When I log out
- Then I should be logged in
- Then I should be logged in as "administrator"
- Then I should see the login form
- Then the login form should send me back to "/dashboard"

Cucumber step definitions for apps built with Next.js, a plugin for webship-js (Playwright and Cucumber): hydration, client-side navigation and the route announcer, prefetching, streaming and loading states, form actions and their pending states, the not-found and error pages, the image component's lazy and optimized images, static and dynamic pages, the production build and the development error overlay, and a login form with sessions, each step waiting on the framework's own signals, never on a clock.

- Install: `npm install --save-dev @webship-js/nextjs-steps`
- npm: https://www.npmjs.com/package/@webship-js/nextjs-steps
- Source: https://github.com/webship/nextjs-steps
- Docs: https://webship.co/docs/webship-js/2.0.x
- Load it: add `'node_modules/@webship-js/nextjs-steps/tests/step-definitions/*.steps.js'` to `require` in cucumber.js, after the webship-js steps (the pack's README has the details).

## Steps (48)

### Then I should be on a 404 page

The page is a not-found page: its document answered 404 (or, after a client-side navigation, the payload of the new page did), or the page carries the "noindex" and the default heading the framework gives a page it cannot find. Error pages carry @js-off in a feature: the browser logs "Failed to load resource" for the 404.

```gherkin
Then I should be on a 404 page
And we should be on a 404 page
Then I should not be on a 404 page
And I should be on a 404 page
Then we should not be on a 404 page
```

Pattern: `/^(I |we )*should( not)* be on a 404 page$/`

### Then I should be on the default 404 page

The page is the framework's own not-found page (the app has no not-found page of its own for this address): the heading "404" and "This page could not be found.".

```gherkin
Then I should be on the default 404 page
And we should be on the default 404 page
Then I should not be on the default 404 page
And I should be on the default 404 page
Then we should not be on the default 404 page
```

Pattern: `/^(I |we )*should( not)* be on the default 404 page$/`

### Then the error page should show "Something went wrong!"

The page shows the error page of an error boundary with the given words, and an error did happen: the document answered with a server error, the console reported the production error of a failed server render, a request of the page failed on the server, or the page raised an error. With "not", the words are not on the page. Error pages carry @js-off in a feature.

```gherkin
Then the error page should show "Something went wrong!"
And the error page should show "Try again"
Then the error page should not show "Something went wrong!"
Then error page should show "Something went wrong!"
And the error page should not show "Application error"
```

Pattern: `/^(?:the )?error page should( not)* show "([^"]*)?"$/`

### Then the page should not show the details of the error

Whether the page shows the details of an error to the visitor: a stack trace, or the error overlay of the development server. A production build keeps them to itself (the page and the console get a digest instead).

```gherkin
Then the page should not show the details of the error
And the page should not show the details of the error
Then the page should show the details of the error
Then page should not show the details of the error
And the page should show the details of the error
```

Pattern: `/^(?:the )?page should( not)* show the details of the error$/`

### Then the development error overlay should be shown

Whether the development server's error overlay is shown over the page (a dialog of the development tools). A production build never shows it.

```gherkin
Then the development error overlay should be shown
Then the development error overlay should not be shown
And the development error overlay should be shown
And development error overlay should not be shown
Then the development error overlay should not be shown
```

Pattern: `/^(?:the )?development error overlay should( not)* be shown$/`

### Then the development error overlay should show "invalid input syntax for type uuid"

The words of the development error overlay: its title (the kind of error) and its message contain them.

```gherkin
Then the development error overlay should show "invalid input syntax for type uuid"
And the development error overlay should show "PostgresError"
Then development error overlay should show "Failed to fetch invoice."
And the development error overlay should show "Server"
Then the development error overlay should show "invalid input syntax"
```

Pattern: `/^(?:the )?development error overlay should show "([^"]*)?"$/`

### Then the development error overlay should list 2 errors

How many errors the development error overlay lists (the count in its header).

```gherkin
Then the development error overlay should list 2 errors
And the development error overlay should list 1 error
Then development error overlay should list 3 errors
And the development error overlay should list 2 errors
Then the development error overlay should list 1 error
```

Pattern: `/^(?:the )?development error overlay should list (\d+) errors?$/`

### Then the development tools should be on the page

Whether the development tools of the development server are on the page (their indicator in a corner). A production build has none.

```gherkin
Then the development tools should be on the page
Then the development tools should not be on the page
And the development tools should not be on the page
And development tools should be on the page
Then the development tools should not be on the page
```

Pattern: `/^(?:the )?development tools should( not)* be on the page$/`

### When I send the form with "Create Invoice"

Send a form with its button, by the button's name: the step waits for the button to be hydrated, clicks it, and waits for the form's action on the server and for the page that follows (the same page with its messages, or the page the action sends the browser to). It fails when the browser holds the form back (a required field left empty, an address that is not one).

```gherkin
When I send the form with "Create Invoice"
And we send the form with "Edit Invoice"
When I send the form with "Log in"
When I send the form with "Delete" in the "$42.17" row
And I send the form with "Delete" in the "Oak Example" row
```

Pattern: `/^(I |we )*send the form with "([^"]*)?"(?: in the "([^"]*)?" row)?$/`

### Then the form should have been sent without a full page reload

The last form sent was handled in the page: its action ran on the server through the app's own request, and the browser kept its document (no full page reload, as a plain HTML form would do).

```gherkin
Then the form should have been sent without a full page reload
And the form should have been sent without a full page reload
Then form should have been sent without a full page reload
And form should have been sent without a full page reload
Then the form should have been sent without a full page reload
```

Pattern: `/^(?:the )?form should have been sent without a full page reload$/`

### Then the field "Choose customer" should show the error "Please select a customer."

The error a field shows: the text of the element its aria-describedby (or aria-errormessage) names, as a screen reader reads it with the field; for a group of radio buttons named by its legend, the messages of the group. The step waits for the error to appear ("should not" for it to go).

```gherkin
Then the field "Choose customer" should show the error "Please select a customer."
And the field "Choose an amount" should show the error "Please enter an amount greater than $0."
And the field "Set the invoice status" should show the error "Please select an invoice status."
Then the field "Choose customer" should not show the error "Please select a customer."
Then field "Choose an amount" should not show the error "Please enter an amount greater than $0."
```

Pattern: `/^(?:the )?field "([^"]*)?" should( not)* show the error "([^"]*)?"$/`

### Then the form should show the message "Missing Fields. Failed to Create Invoice."

A message of the form as a whole, in one of its live regions (aria-live, an alert, a status): what the form's action sent back. The step waits for it to appear ("should not" for it to go).

```gherkin
Then the form should show the message "Missing Fields. Failed to Create Invoice."
And the form should show the message "Invalid credentials."
Then the form should not show the message "Invalid credentials."
Then form should show the message "Missing Fields. Failed to Update Invoice."
And the form should not show the message "Missing Fields. Failed to Create Invoice."
```

Pattern: `/^(?:the )?form should( not)* show the message "([^"]*)?"$/`

### Then the "Log in" button should be busy

Whether a button says that its form is on its way: disabled, aria-disabled or aria-busy while the form's action runs (the pending state of the form). "should be busy" waits for it; "should not be busy" waits for it to end.

```gherkin
Then the "Log in" button should be busy
And the "Log in" button should not be busy
Then the "Create Invoice" button should not be busy
Then "Log in" button should be busy
And the "Edit Invoice" button should not be busy
```

Pattern: `/^(?:the )?"([^"]*)?" button should( not)* be busy$/`

### Then the image "Ivy Example's profile picture" should load lazily

Whether the image loads lazily (loading="lazy": the browser fetches it when it comes near the window), as the image component makes every image that is not marked as a priority.

```gherkin
Then the image "Ivy Example's profile picture" should load lazily
And the image "logomark" should load lazily
Then the image "logo" should not load lazily
Then image "Screenshots of the dashboard project showing desktop version" should load lazily
And the image "Oak Example's profile picture" should load lazily
```

Pattern: `/^(?:the )?image "([^"]*)?" should( not)* load lazily$/`

### Then the image "logo" should be preloaded

Whether the page asks for the image ahead of time: a <link rel="preload" as="image"> for it in the head, as the image component adds for an image marked as a priority.

```gherkin
Then the image "logo" should be preloaded
And the image "logomark" should not be preloaded
Then image "logo" should be preloaded
Then the image "Ivy Example's profile picture" should not be preloaded
And the image "logo" should be preloaded
```

Pattern: `/^(?:the )?image "([^"]*)?" should( not)* be preloaded$/`

### Then the image "Ivy Example's profile picture" should be optimized

Whether the image comes from the app's image optimizer (/_next/image), which sends a size made for the screen (the widths of its srcset) in a modern format. An SVG and an image marked as unoptimized come as they are.

```gherkin
Then the image "Ivy Example's profile picture" should be optimized
And the image "logo" should not be optimized
Then image "Screenshots of the dashboard project showing desktop version" should be optimized
Then the image "logomark" should not be optimized
And the image "Oak Example's profile picture" should be optimized
```

Pattern: `/^(?:the )?image "([^"]*)?" should( not)* be optimized$/`

### Then the image "Ivy Example's profile picture" should be served as "image/webp"

The format the server sends the image in, for a browser that takes the modern formats: "image/webp" or "image/avif" from the image optimizer.

```gherkin
Then the image "Ivy Example's profile picture" should be served as "image/webp"
And the image "Screenshots of the dashboard project showing desktop version" should be served as "image/webp"
Then image "Oak Example's profile picture" should be served as "image/webp"
Then the image "logo" should be served as "image/svg+xml"
And the image "Ivy Example's profile picture" should be served as "image/webp"
```

Pattern: `/^(?:the )?image "([^"]*)?" should be served as "([^"]*)?"$/`

### Then the image "Ivy Example's profile picture" should have a width and a height

Whether the image has a width and a height before it loads, so the page keeps its place and does not shift (as the image component asks for).

```gherkin
Then the image "Ivy Example's profile picture" should have a width and a height
And the image "logo" should have a width and a height
Then image "logomark" should have a width and a height
Then the image "Screenshots of the dashboard project showing desktop version" should have a width and a height
And the image "Oak Example's profile picture" should have a width and a height
```

Pattern: `/^(?:the )?image "([^"]*)?" should have a width and a height$/`

### Then the image "Ivy Example's profile picture" should have loaded

Whether the browser has fetched and decoded the image. A lazy image out of the window has not loaded yet; "should have loaded" waits for it.

```gherkin
Then the image "Ivy Example's profile picture" should have loaded
And the image "Screenshot of the dashboard project showing mobile version" should not have loaded
Then image "logomark" should have loaded
Then the image "Oak Example's profile picture" should not have loaded
And the image "logo" should have loaded
```

Pattern: `/^(?:the )?image "([^"]*)?" should( not)* have loaded$/`

### When I scroll the image "Oak Example's profile picture" into view

Bring the image to the middle of the window, as a person scrolling to it does, and wait for it to load (a lazy image loads only then).

```gherkin
When I scroll the image "Oak Example's profile picture" into view
And we scroll the image "Ivy Example's profile picture" into view
When I scroll the image "logomark" into view
When I scroll the image "Ivy Example's profile picture" into view
And I scroll the image "Oak Example's profile picture" into view
```

Pattern: `/^(I |we )*scroll the image "([^"]*)?" into view$/`

### Given the network is slow

A slow network for the page, as on a slow mobile connection: every answer comes slowly, so the parts the app streams arrive one after the other and their loading states stay on the screen long enough to be seen. Chromium only (its own network emulation). "is no longer slow" brings the speed back.

```gherkin
Given the network is slow
And the network is slow
When the network is no longer slow
Given network is slow
And the network is no longer slow
```

Pattern: `/^(?:the )?network is (no longer )?slow$/`

### When I start to go to "/dashboard/invoices"

Start loading a page of the app and return as soon as the server starts to answer, without waiting for the page to load: for the scenarios that look at a page while its parts still stream in (a slow network shows them).

```gherkin
When I start to go to "/dashboard/invoices"
And we start to go to "/dashboard"
When I start to go to "/dashboard/customers"
When I start to go to "/"
And I start to go to "/dashboard/invoices?page=2"
```

Pattern: `/^(I |we )*start to go to "([^"]*)?"$/`

### Then a part of the page should show its loading state

Whether a part of the page shows its loading state: a part the server streamed that still waits for its content (the HTML's own markers), or a Suspense boundary of the app showing its fallback (a skeleton, a spinner, a loading.js page). "a part … should show" waits for one to appear; "no part … should show" waits for every one to be replaced by its content.

```gherkin
Then a part of the page should show its loading state
Then no part of the page should show its loading state
And a part of the page should show its loading state
And no part of the page should show its loading state
But no part of the page should show its loading state
```

Pattern: `/^(a|no) part of the page should show its loading state$/`

### Given the server's answers are held back

Hold back the app's answers from here on: the payload of a navigation, a form action and the data of a page wait until "the server's answers come through". For the scenarios that look at what a page shows while it waits: the page it keeps, a form that says it is busy.

```gherkin
Given the server's answers are held back
And the server's answers are held back
When the server's answers are held back
Given server's answers are held back
And the server's answers are held back
```

Pattern: `/^(?:the )?server's answers are held back$/`

### When the server's answers come through

Let the answers held back go, and wait for the page to be ready with them.

```gherkin
When the server's answers come through
And the server's answers come through
Then the server's answers come through
When server's answers come through
And the server's answers come through
```

Pattern: `/^(?:the )?server's answers come through$/`

### Then the page should be waiting for the server

Whether the page waits for the server: a request it needs is on the way (a navigation's payload, a form action, a page's data, a request of the app). "should be" waits for one to start; "should not be" for every one to end.

```gherkin
Then the page should be waiting for the server
And the page should be waiting for the server
Then the page should not be waiting for the server
Then page should be waiting for the server
And the page should not be waiting for the server
```

Pattern: `/^(?:the )?page should( not)* be waiting for the server$/`

### When I wait for the page to finish loading

Wait until the page is ready; the alias a scenario reads after a page that streams, where "finished loading" is what a person says.

```gherkin
When I wait for the page to finish loading
And we wait for the page to finish loading
Then I wait for the page to finish loading
When we wait for the page to finish loading
And I wait for the page to finish loading
```

Pattern: `/^(I |we )*wait for the page to finish loading$/`

### When I click the link "Invoices" without a full page reload

Click a link by its name and let the router show the new page in the same document: the step waits for the link to be hydrated, then for the navigation to finish, and fails if the browser loaded a new document.

```gherkin
When I click the link "Invoices" without a full page reload
And we click the link "Customers" without a full page reload
When I click the link "Home" without a full page reload
When I click the link "Users List" without a full page reload
And I click the link "About" without a full page reload
```

Pattern: `/^(I |we )*click the link "([^"]*)?" without a full page reload$/`

### When I go back without a full page reload

Go back (or forward) one page with the browser's own button, the router showing that page again in the same document.

```gherkin
When I go back without a full page reload
And we go back without a full page reload
When I go forward without a full page reload
And I go forward without a full page reload
When we go forward without a full page reload
```

Pattern: `/^(I |we )*go (back|forward) without a full page reload$/`

### Then the page should have a route announcer

The route announcer: the live region the router fills with the title of each new page (an empty region after the first load, as a screen reader reads that page itself).

```gherkin
Then the page should have a route announcer
And page should have a route announcer
Then the page should not have a route announcer
Then the page should have a route announcer
And the page should have a route announcer
```

Pattern: `/^(?:the )?page should( not)* have a route announcer$/`

### Then the route announcer should announce "Invoices | Acme Dashboard"

What the route announcer says: the title of the page the router just showed, or its start (the words before the rest of a title template: "Invoices" for "Invoices | Acme Dashboard"); letter case and white space ignored.

```gherkin
Then the route announcer should announce "Invoices | Acme Dashboard"
And route announcer should announce "Customers | Acme Dashboard"
Then the route announcer should not announce "Invoices | Acme Dashboard"
Then the route announcer should announce "Users List"
And the route announcer should announce "About"
```

Pattern: `/^(?:the )?route announcer should( not)* announce "([^"]*)?"$/`

### Then the page "/dashboard/invoices" should be prefetched

The router fetched a page ahead of a click (a link of it in the window): the App Router fetches the page's payload (header next-router-prefetch), the Pages Router its data or its code. Production builds prefetch; the development server does not.

```gherkin
Then the page "/dashboard/invoices" should be prefetched
And the page "/dashboard/customers" should be prefetched
Then the page "/login" should not be prefetched
Then page "/users" should be prefetched
And the page "/about" should be prefetched
```

Pattern: `/^(?:the )?page "([^"]*)?" should( not)* be prefetched$/`

### When I wait for the page to be ready

Wait until the page is ready: loaded and hydrated, no part of it showing a loading state, and no request of the app running (see nextjs-helpers.js). Fails with what the page was still doing when the time ran out.

```gherkin
When I wait for the page to be ready
And I wait for the page to be ready
When we wait for the page to be ready
Then I wait for the page to be ready
Given we wait for the page to be ready
```

Pattern: `/^(I |we )*wait for the page to be ready$/`

### Then I should see a hydrated page

The page has hydrated: the app took over the HTML the server sent (its root carries React's fiber) and no part of it is still waiting to be hydrated. With "not", the page shows only the server's HTML.

```gherkin
Then I should see a hydrated page
And we should see a hydrated page
Then I should not see a hydrated page
And I should see a hydrated page
Then we should not see a hydrated page
```

Pattern: `/^(I |we )*should( not)* see a hydrated page$/`

### Then there should be no hydration errors

No hydration error on this page: the HTML of the server and the first render in the browser were the same (React reports a mismatch in the console: in words in development, as the errors #418, #423 and #425 in production).

```gherkin
Then there should be no hydration errors
And there should be no hydration errors
Then there should be hydration errors
But there should be no hydration errors
Then there should be no hydration errors
```

Pattern: `/^there should be (no )?hydration errors$/`

### Then the site should be served as a production build

The app is served as a production build: no development tools on the page, no development server behind it. With "not", it is the development server.

```gherkin
Then the site should be served as a production build
And the site should be a production build
Then the site should not be served as a production build
Then site should be served as a production build
And the site should not be a production build
```

Pattern: `/^(?:the )?site should( not)* be (?:served as )?a production build$/`

### Then the page should be served by the app router

The router that serves the page: the App Router (the app/ folder) or the Pages Router (the pages/ folder).

```gherkin
Then the page should be served by the app router
Then the page should be served by the pages router
And page should be served by the app router
And the page should be served by the pages router
Then the page should be served by the app router
```

Pattern: `/^(?:the )?page should be served by the (app|pages) router$/`

### Then the page should run on the release "16"

The release of the framework the page runs on: "16" for any 16.x release, "16.4" for any 16.4.x, "16.4.6" for exactly that one.

```gherkin
Then the page should run on the release "16"
And the page should run on the release "16.4.6"
Then the page should not run on the release "14"
Then page should run on the release "15.5"
And the page should run on the release "16.4"
```

Pattern: `/^(?:the )?page should( not)* run on the release "([^"]*)"$/`

### Then the page should be prerendered

Whether the server sends the page from what it prerendered (at build time or by revalidation) or renders it for each request: the headers of its answer (x-nextjs-prerender, x-nextjs-cache, a shared cache time in Cache-Control) and, for the Pages Router, the page's own data (a page optimized to static HTML, or one with getStaticProps; getServerSideProps renders for each request).

```gherkin
Then the page should be prerendered
Then the page should not be prerendered
And the page should be prerendered
And page should not be prerendered
Then the page should be prerendered
```

Pattern: `/^(?:the )?page should( not)* be prerendered$/`

### Given I am a logged in user with the "administrator" user

Log in as an account of the users registry (`worldParameters.users` in cucumber.js), by its handle. An account that logged in earlier in the run takes its session over; otherwise the step logs in through the login form. The browser ends on the page the app shows after a login.

```gherkin
Given I am a logged in user with the "administrator" user
Given we are a logged in user with the "editor" user
Given I am a logged in user with "administrator"
And I am a logged in user with the "editor" user
Given we are a logged in user with the "administrator" user
```

Pattern: `/^(I am |we are )*a logged in user with( the)* "([^"]*)"( user)*$/`

### When I log in as "administrator" with the login form

Log in through the login form as an account of the users registry, as a person does: a new session, never one taken over. For the scenarios that test the form itself; the step fails when the app refuses the login.

```gherkin
When I log in as "administrator" with the login form
When we log in as "editor" with the login form
And I log in as "editor" with the login form
When I log in as "administrator" with the login form
And we log in as "administrator" with the login form
```

Pattern: `/^(I |we )*log in as "([^"]*)" with the login form$/`

### When I log in with the email "administrator@example.com" and the password "wrong-password"

Send the login form with an address and a password as typed: for the refusals (a wrong password, an address the app does not know). The step does not fail when the app refuses; the next steps say what it shows.

```gherkin
When I log in with the email "administrator@example.com" and the password "wrong-password"
When we log in with the email "nobody@example.com" and the password "wrong-password"
And I log in with the email "editor@example.com" and the password "not-the-password"
When I log in with the email "administrator@example.com" and the password "123"
When I log in with the email "not-an-address" and the password "wrong-password"
```

Pattern: `/^(I |we )*log in with the email "([^"]*)" and the password "([^"]*)"$/`

### When I fill in the login form as "administrator"

Open the login page as a new visitor and fill in its form with an account of the users registry, without sending it: for the scenarios that look at the form while it is sent (its button busy, the answers held back).

```gherkin
When I fill in the login form as "administrator"
And we fill in the login form as "editor"
Given I fill in the login form as "editor"
When I fill in the login form as "editor"
And I fill in the login form as "administrator"
```

Pattern: `/^(I |we )*fill in the login form as "([^"]*)"$/`

### When I log out

Log out with the app's own button or link ("Sign Out", "Log out"), and wait for the page the app shows after it. The session of the account is forgotten for the rest of the run.

```gherkin
When I log out
And we log out
Then I log out
When we log out
And I log out
```

Pattern: `/^(I |we )*log out$/`

### Then I should be logged in

Whether anybody is signed in: the app's session address answers with a user (or null). With "not", nobody is.

```gherkin
Then I should be logged in
Then I should not be logged in
And we should be logged in
And I should not be logged in
Then we should not be logged in
```

Pattern: `/^(I |we )*should( not)* be logged in$/`

### Then I should be logged in as "administrator"

Who is signed in: the session address answers with the account of the users registry the handle names (its address).

```gherkin
Then I should be logged in as "administrator"
And we should be logged in as "editor"
Then I should be logged in as "editor"
And I should be logged in as "administrator"
Then we should be logged in as "administrator"
```

Pattern: `/^(I |we )*should be logged in as "([^"]*)"$/`

### Then I should see the login form

The page shows the app's login form (a visible form with a password field), at the login page (`worldParameters.loginPath`).

```gherkin
Then I should see the login form
And we should see the login form
Then I should not see the login form
And I should see the login form
Then we should see the login form
```

Pattern: `/^(I |we )*should( not)* see the login form$/`

### Then the login form should send me back to "/dashboard"

Where the login form will send the person back to once logged in: the page they asked for, kept in the address of the login page (callbackUrl, redirect, next, returnTo, from).

```gherkin
Then the login form should send me back to "/dashboard"
And the login form should send us back to "/dashboard/invoices"
Then login form should send me back to "/dashboard/customers"
And the login form should send me back to "/dashboard/invoices?page=2"
Then the login form should send me back to "/dashboard"
```

Pattern: `/^(?:the )?login form should send (?:me|us) back to "([^"]*)"$/`
