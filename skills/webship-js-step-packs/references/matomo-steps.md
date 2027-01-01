# @webship-js/matomo-steps

> Source: @webship-js/matomo-steps 2.0.3 (npm, MIT), https://github.com/webship/matomo-steps. Generated 2027-01-01 by scripts/refresh-knowledge.sh.

## Contents

- When I add the goal "Products page" for visits to pages whose URL contains "products.html"
- When I delete the goal "Products page"
- Then the goals should list "Contact page"
- When I add the website "Second test site" for the domain "second.example.org"
- When I delete the website "Second test site"
- Then the web analytics should list the website "Webship test site"
- Then the tracking code of the website "Webship test site" should load the tracker
- Then visitors' IP addresses should be masked by 2 bytes
- When I mask 3 bytes of visitors' IP addresses
- Then the web analytics should offer "Manage Goals"
- When I open the dashboard
- Then the dashboard should show the widget "Visits Overview"
- When I open the "Visits Log" report under "Visitors"
- Then the figure "Visits" should read "5"
- Then the report should list "blog.example.org"
- Then the visits log should list 5 visits
- Then the visits log should show a visit with "Campaign: webship-newsletter" and "Contact page"
- When I choose the date range "Last 7 days"
- When I choose the segment "Visits from a campaign"
- Then the reports should be for the segment "Visits from a campaign"
- Given I am a logged in user with the "administrator" user
- When I log in with the "editor" user
- When I log in as "editor" with the password "not-the-right-password"
- Given I am not logged in
- Then I should be logged in with the "editor" user
- When I sign out of the web analytics
- Then I should be signed out of the web analytics
- Then the web analytics should refuse "editor" with a wrong password
- Then the web analytics should make no outside requests
- When I visit the test page "index.html"
- Then the visit should be recorded
- When I opt out of being tracked on the test page "privacy.html"
- Then the test page "privacy.html" should say I am opted out

Cucumber step definitions for Matomo, the open-source web analytics, a pack for webship-js (Playwright and Cucumber): signing in and out and the refusal, the dashboard and its widgets, the reports (visitors, behaviour, acquisition, goals) and their figures, the visits log, the date range and segments, goals and websites, the IP anonymisation and the visitors' opt-out, and test pages whose visits the tracker records. What a scenario adds is removed at its end; a setting it changes is put back.

- Install: `npm install --save-dev @webship-js/matomo-steps`
- npm: https://www.npmjs.com/package/@webship-js/matomo-steps
- Source: https://github.com/webship/matomo-steps
- Docs: https://webship.co/docs/webship-js/2.0.x/matomo-step-definitions
- Load it: add `'node_modules/@webship-js/matomo-steps/tests/step-definitions/*.steps.js'` to `require` in cucumber.js, after the webship-js steps (the pack's README has the details).

## Steps (33)

### When I add the goal "Products page" for visits to pages whose URL contains "products.html"

Add a goal for visits to pages whose address contains a text (Goals > Manage Goals > Add a new goal); the step waits until the goal is listed. The goal is removed at the end of the scenario.

```gherkin
When I add the goal "Products page" for visits to pages whose URL contains "products.html"
When I add the goal "Search page" for visits to pages whose URL contains "search.html"
And I add the goal "Privacy page" for visits to pages whose URL contains "privacy.html"
When we add the goal "Products page" for visits to pages whose URL contains "products"
* I add the goal "Home page" for visits to pages whose URL contains "index.html"
```

Pattern: `/^(?:I|we) add the goal "([^"]+)" for visits to pages whose URL contains "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/matomo-step-definitions/when-i-add-the-goal-for-visits-to-pages-whose-url-contains

### When I delete the goal "Products page"

Delete a goal from Goals > Manage Goals, confirming the analytics' own question.

```gherkin
When I delete the goal "Products page"
When I delete the goal "Search page"
And I delete the goal "Products page"
When we delete the goal "Privacy page"
* I delete the goal "Home page"
```

Pattern: `/^(?:I|we) delete the goal "([^"]+)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/matomo-step-definitions/when-i-delete-the-goal

### Then the goals should list "Contact page"

Goals > Manage Goals lists a goal of this name, or does not.

```gherkin
Then the goals should list "Contact page"
Then the goals should not list "Products page"
And the goals should list "Products page"
Then the goals should list "Contact page"
* the goals should not list "Search page"
```

Pattern: `/^the goals should (not )?list "([^"]+)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/matomo-step-definitions/then-the-goals-should-list

### When I add the website "Second test site" for the domain "second.example.org"

Add a website for a domain (Administration > Websites > Manage > Add a new measurable > Website); the step waits until the analytics says it was created. The website is removed at the end of the scenario.

```gherkin
When I add the website "Second test site" for the domain "second.example.org"
When I add the website "Shop" for the domain "shop.example.com"
And I add the website "Blog" for the domain "blog.example.org"
When we add the website "Docs" for the domain "docs.example.org"
* I add the website "Second test site" for the domain "second.example.org"
```

Pattern: `/^(?:I|we) add the website "([^"]+)" for the domain "([^"]+)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/matomo-step-definitions/when-i-add-the-website-for-the-domain

### When I delete the website "Second test site"

Delete a website from Administration > Websites > Manage, confirming with the account's password as the analytics asks (deleting a website deletes its data).

```gherkin
When I delete the website "Second test site"
When I delete the website "Shop"
And I delete the website "Blog"
When we delete the website "Docs"
* I delete the website "Second test site"
```

Pattern: `/^(?:I|we) delete the website "([^"]+)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/matomo-step-definitions/when-i-delete-the-website

### Then the web analytics should list the website "Webship test site"

Administration > Websites > Manage lists a website of this name, or does not.

```gherkin
Then the web analytics should list the website "Webship test site"
Then the web analytics should not list the website "Second test site"
And the web analytics should list the website "Second test site"
Then the web analytics should list the website "Webship test site"
* the web analytics should not list the website "Shop"
```

Pattern: `/^the web analytics should (not )?list the website "([^"]+)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/matomo-step-definitions/then-the-web-analytics-should-list-the-website

### Then the tracking code of the website "Webship test site" should load the tracker

The tracking code the analytics gives for a website (Administration > Websites > Tracking Code) loads its tracker from this site, for that website's id.

```gherkin
Then the tracking code of the website "Webship test site" should load the tracker
And the tracking code of the website "Webship test site" should load the tracker
Then the tracking code of the website "Second test site" should load the tracker
And the tracking code of the website "Second test site" should load the tracker
* the tracking code of the website "Webship test site" should load the tracker
```

Pattern: `/^the tracking code of the website "([^"]+)" should load the tracker$/`

Docs: https://webship.co/docs/webship-js/2.0.x/matomo-step-definitions/then-the-tracking-code-of-the-website-should-load-the-tracker

### Then visitors' IP addresses should be masked by 2 bytes

The analytics masks this many bytes of visitors' IP addresses (Administration > Privacy > Anonymize data), 4 being the whole address.

```gherkin
Then visitors' IP addresses should be masked by 2 bytes
Then visitors' IP addresses should be masked by 3 bytes
And visitors' IP addresses should be masked by 2 bytes
Then visitors' IP addresses should be masked by 1 byte
* visitors' IP addresses should be masked by 4 bytes
```

Pattern: `/^visitors' IP addresses should be masked by ([1-4]) bytes?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/matomo-step-definitions/then-visitors-ip-addresses-should-be-masked-by-2-bytes

### When I mask 3 bytes of visitors' IP addresses

Mask this many bytes of visitors' IP addresses (Administration > Privacy > Anonymize data), and save; the step waits until the analytics says the settings were updated. The setting found is put back at the end of the scenario.

```gherkin
When I mask 3 bytes of visitors' IP addresses
When I mask 2 bytes of visitors' IP addresses
And I mask 1 byte of visitors' IP addresses
When we mask 4 bytes of visitors' IP addresses
* I mask 3 bytes of visitors' IP addresses
```

Pattern: `/^(?:I|we) mask ([1-4]) bytes? of visitors' IP addresses$/`

Docs: https://webship.co/docs/webship-js/2.0.x/matomo-step-definitions/when-i-mask-3-bytes-of-visitors-ip-addresses

### Then the web analytics should offer "Manage Goals"

The analytics offers this item to the signed-in account, or does not: a menu entry, a link or a button of the page shown, by its text ("Manage Goals", "Add a new goal", "Administration" …).

```gherkin
Then the web analytics should offer "Manage Goals"
Then the web analytics should not offer "Add a new goal"
And the web analytics should not offer "Add a new measurable"
Then the web analytics should offer "Visits Log"
* the web analytics should not offer "Manage Goals"
```

Pattern: `/^the web analytics should (not )?offer "([^"]+)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/matomo-step-definitions/then-the-web-analytics-should-offer

### When I open the dashboard

Open the dashboard of the site the reports are about.

```gherkin
When I open the dashboard
And I open the dashboard
When we open the dashboard
Given I open the dashboard
* we open the dashboard
```

Pattern: `/^(?:I|we) open the dashboard$/`

Docs: https://webship.co/docs/webship-js/2.0.x/matomo-step-definitions/when-i-open-the-dashboard

### Then the dashboard should show the widget "Visits Overview"

The dashboard shows this widget (its name in the widget's title bar).

```gherkin
Then the dashboard should show the widget "Visits Overview"
And the dashboard should show the widget "Visits Over Time"
Then the dashboard should show the widget "Channel Types"
And the dashboard should show the widget "Visits in real-time"
* the dashboard should show the widget "Visitor Map"
```

Pattern: `/^the dashboard should show the widget "([^"]+)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/matomo-step-definitions/then-the-dashboard-should-show-the-widget

### When I open the "Visits Log" report under "Visitors"

Open a report from the menu as a person does: the category ("Visitors", "Behaviour", "Acquisition", "Goals") then the report in it; the step waits until the report's page has loaded.

```gherkin
When I open the "Visits Log" report under "Visitors"
When I open the "Pages" report under "Behaviour"
And I open the "All Channels" report under "Acquisition"
When we open the "Overview" report under "Goals"
* I open the "Campaigns" report under "Acquisition"
```

Pattern: `/^(?:I|we) open the "([^"]+)" report under "([^"]+)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/matomo-step-definitions/when-i-open-the-report-under

### Then the figure "Visits" should read "5"

A figure of the report shown reads this value ("Visits", "Pageviews", "Searches", "Bounce Rate" …), as the page shows it ("5", "40%", "1 min 37s").

```gherkin
Then the figure "Visits" should read "5"
And the figure "Pageviews" should read "8"
Then the figure "Searches" should read "1"
And the figure "Bounce Rate" should read "40%"
* the figure "Actions per Visit" should read "1.8"
```

Pattern: `/^the figure "([^"]+)" should read "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/matomo-step-definitions/then-the-figure-should-read

### Then the report should list "blog.example.org"

A table of the report shown lists a row with this label, and with a count in a column when the step names one (the column as its heading says it: "Visits", "Pageviews", "Conversions" …).

```gherkin
Then the report should list "blog.example.org"
Then the report should list "Campaigns" with 1 in "Visits"
And the report should list "webship-newsletter" with 1 in "Unique visitors"
Then the report should list "analytics"
* the report should list "Direct Entry" with 2 in "Visits"
```

Pattern: `/^the report should list "([^"]+)"(?: with (\d+) in "([^"]+)")?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/matomo-step-definitions/then-the-report-should-list

### Then the visits log should list 5 visits

The visits log shown lists this many visits (one card per visit).

```gherkin
Then the visits log should list 5 visits
And the visits log should list 1 visit
Then the visits log should list 5 visits
And the visits log should list 35 visits
* the visits log should list 1 visit
```

Pattern: `/^the visits log should list (\d+) visits?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/matomo-step-definitions/then-the-visits-log-should-list-5-visits

### Then the visits log should show a visit with "Campaign: webship-newsletter" and "Contact page"

The visits log shows a visit that has all these texts (its referrer, a campaign, a page, a goal, a country …).

```gherkin
Then the visits log should show a visit with "Campaign: webship-newsletter" and "Contact page"
Then the visits log should show a visit with "blog.example.org"
And the visits log should show a visit with "Germany" and "search.example.com"
Then the visits log should show a visit with "/webship-test/index.html"
* the visits log should show a visit with "analytics" and "Contact page"
```

Pattern: `/^the visits log should show a visit with ((?:"[^"]+"(?:, | and )?)+)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/matomo-step-definitions/then-the-visits-log-should-show-a-visit-with-and

### When I choose the date range "Last 7 days"

Choose the date range of the reports from the period selector's choices ("Today", "Yesterday", "Last 7 days", "Last 30 days", "Last week (Mon - Sun)", "Last month" …), and apply it.

```gherkin
When I choose the date range "Last 7 days"
When I choose the date range "Yesterday"
And I choose the date range "Today"
When we choose the date range "Last 30 days"
* I choose the date range "Last month"
```

Pattern: `/^(?:I|we) choose the date range "([^"]+)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/matomo-step-definitions/when-i-choose-the-date-range

### When I choose the segment "Visits from a campaign"

Show the reports for a segment the site has (the segment list of the segment bar), by its name; "All visits" goes back to every visit.

```gherkin
When I choose the segment "Visits from a campaign"
When I choose the segment "All visits"
And I choose the segment "Visits from a campaign"
When we choose the segment "All visits"
* I choose the segment "Visits from a campaign"
```

Pattern: `/^(?:I|we) choose the segment "([^"]+)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/matomo-step-definitions/when-i-choose-the-segment

### Then the reports should be for the segment "Visits from a campaign"

The segment bar shows this segment as the one the reports are for.

```gherkin
Then the reports should be for the segment "Visits from a campaign"
Then the reports should be for the segment "All visits"
And the reports should be for the segment "Visits from a campaign"
Then the reports should be for the segment "All visits"
* the reports should be for the segment "Visits from a campaign"
```

Pattern: `/^the reports should be for the segment "([^"]+)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/matomo-step-definitions/then-the-reports-should-be-for-the-segment

### Given I am a logged in user with the "administrator" user

Sign in with an account of the users registry in cucumber.js (`worldParameters.users`), by its handle, and make sure the session is that account's. The first time in a run the account goes through the sign-in form; after that its session is put back.

```gherkin
Given I am a logged in user with the "administrator" user
Given I am a logged in user with the "editor" user
Given we are a logged in user with the "viewer" user
And I am a logged in user with the "editor" user
When I am a logged in user with the "viewer" user
```

Pattern: `/^(I am|we are) a logged in user with the "([^"]*)" user$/`

Docs: https://webship.co/docs/webship-js/2.0.x/matomo-step-definitions/given-i-am-a-logged-in-user-with-the-user

### When I log in with the "editor" user

Sign in through the form with the user name and the password of an account of the users registry, and assert nothing: the step to use when the scenario is about the sign-in itself.

```gherkin
When I log in with the "editor" user
When I log in with the "viewer" user
When we log in with the "administrator" user
And I log in with the "editor" user
When log in with the "viewer" user
```

Pattern: `/^(I |we )*log in with the "([^"]*)" user$/`

Docs: https://webship.co/docs/webship-js/2.0.x/matomo-step-definitions/when-i-log-in-with-the-user

### When I log in as "editor" with the password "not-the-right-password"

Fill in the sign-in form with a user name (or e-mail address) and a password as typed in the step, and send it. It asserts nothing.

```gherkin
When I log in as "editor" with the password "not-the-right-password"
When I log in as "nobody" with the password "whatever"
When we log in as "viewer@example.com" with the password "wrong"
And I log in as "viewer" with the password "x"
When log in as "editor" with the password "wrong-password"
```

Pattern: `/^(I |we )*log in as "([^"]*)" with the password "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/matomo-step-definitions/when-i-log-in-as-with-the-password

### Given I am not logged in

Forget the browser's session: a visitor.

```gherkin
Given I am not logged in
Given we are not logged in
And I am not logged in
When I am not logged in
Given I am not logged in
```

Pattern: `/^(I am|we are) not logged in$/`

Docs: https://webship.co/docs/webship-js/2.0.x/matomo-step-definitions/given-i-am-not-logged-in

### Then I should be logged in with the "editor" user

The page is signed in as this account of the users registry: the analytics names it as the user of the page.

```gherkin
Then I should be logged in with the "editor" user
Then I should be logged in with the "administrator" user
And we should be logged in with the "viewer" user
Then we should be logged in with the "editor" user
And I should be logged in with the "viewer" user
```

Pattern: `/^(I|we) should be logged in with the "([^"]*)" user$/`

Docs: https://webship.co/docs/webship-js/2.0.x/matomo-step-definitions/then-i-should-be-logged-in-with-the-user

### When I sign out of the web analytics

Sign out of the web analytics: the sign-out icon of its top bar; the step waits until the sign-in form shows.

```gherkin
When I sign out of the web analytics
And I sign out of the web analytics
When we sign out of the web analytics
Then I sign out of the web analytics
* we sign out of the web analytics
```

Pattern: `/^(?:I|we) sign out of the web analytics$/`

Docs: https://webship.co/docs/webship-js/2.0.x/matomo-step-definitions/when-i-sign-out-of-the-web-analytics

### Then I should be signed out of the web analytics

The browser is signed out: the analytics' reports send it to the sign-in form, and no page names a user.

```gherkin
Then I should be signed out of the web analytics
And I should be signed out of the web analytics
Then we should be signed out of the web analytics
And we should be signed out of the web analytics
* I should be signed out of the web analytics
```

Pattern: `/^(?:I|we) should be signed out of the web analytics$/`

Docs: https://webship.co/docs/webship-js/2.0.x/matomo-step-definitions/then-i-should-be-signed-out-of-the-web-analytics

### Then the web analytics should refuse "editor" with a wrong password

The web analytics refuses to sign in a user with a wrong password: its sign-in form stays, says so, and the page names no user. The wrong password is made by the step (never a real one). The account must be one of the users registry or any user name; the analytics blocks an address after many refusals, so refuse sparingly.

```gherkin
Then the web analytics should refuse "editor" with a wrong password
And the web analytics should refuse "viewer" with a wrong password
Then the web analytics should refuse "nobody" with a wrong password
And the web analytics should refuse "viewer@example.com" with a wrong password
* the web analytics should refuse "editor" with a wrong password
```

Pattern: `/^the web analytics should refuse "([^"]+)" with a wrong password$/`

Docs: https://webship.co/docs/webship-js/2.0.x/matomo-step-definitions/then-the-web-analytics-should-refuse-with-a-wrong-password

### Then the web analytics should make no outside requests

No request of the browser went anywhere but the site's own address during the scenario (no font, script, feed or check of another site).

```gherkin
Then the web analytics should make no outside requests
And the web analytics should make no outside requests
Then the web analytics should make no outside requests
And the web analytics should make no outside requests
* the web analytics should make no outside requests
```

Pattern: `/^the web analytics should make no outside requests$/`

Docs: https://webship.co/docs/webship-js/2.0.x/matomo-step-definitions/then-the-web-analytics-should-make-no-outside-requests

### When I visit the test page "index.html"

Visit a test page that carries the tracking code in the visitor's browser of the scenario; the step waits until the tracker has loaded and, when it sends the visit, until the analytics has answered it.

```gherkin
When I visit the test page "index.html"
When I visit the test page "products.html"
And I visit the test page "contact.html"
When we visit the test page "privacy.html"
* I visit the test page "search.html?q=analytics"
```

Pattern: `/^(?:I|we) visit the test page "([^"]+)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/matomo-step-definitions/when-i-visit-the-test-page

### Then the visit should be recorded

The visit to the test page was recorded: the tracker sent it and the analytics accepted it, or it was not sent at all.

```gherkin
Then the visit should be recorded
Then the visit should not be recorded
And the visit should be recorded
And the visit should not be recorded
* the visit should be recorded
```

Pattern: `/^the visit should (not )?be recorded$/`

Docs: https://webship.co/docs/webship-js/2.0.x/matomo-step-definitions/then-the-visit-should-be-recorded

### When I opt out of being tracked on the test page "privacy.html"

Opt out of being tracked with the opt-out a test page offers (its box, unticked as a visitor unticks it); the step waits until the page says the opt-out is complete.

```gherkin
When I opt out of being tracked on the test page "privacy.html"
And I opt out of being tracked on the test page "privacy.html"
When we opt out of being tracked on the test page "privacy.html"
Given I opt out of being tracked on the test page "privacy.html"
* I opt out of being tracked on the test page "privacy.html"
```

Pattern: `/^(?:I|we) opt out of being tracked on the test page "([^"]+)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/matomo-step-definitions/when-i-opt-out-of-being-tracked-on-the-test-page

### Then the test page "privacy.html" should say I am opted out

The opt-out of a test page says the browser is opted out, or that it is not.

```gherkin
Then the test page "privacy.html" should say I am opted out
Then the test page "privacy.html" should say I am not opted out
And the test page "privacy.html" should say I am opted out
Then the test page "privacy.html" should say we are not opted out
* the test page "privacy.html" should say we are opted out
```

Pattern: `/^the test page "([^"]+)" should say (?:I am|we are) (not )?opted out$/`

Docs: https://webship.co/docs/webship-js/2.0.x/matomo-step-definitions/then-the-test-page-should-say-i-am-opted-out
