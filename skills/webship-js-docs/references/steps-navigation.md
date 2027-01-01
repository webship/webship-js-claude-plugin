# Steps: navigation

> Source: webship-js 2.0.25 (npm, MIT), github.com/webship/webship-js branch 2.0.x, tests/step-definitions/navigation.steps.js. Generated 2027-01-01 by scripts/refresh-knowledge.sh.

## Contents

- Given I am an anonymous user
- Given I am on homepage
- Given I am on "/about-us.html"
- When I go to homepage
- When I go to "/contact-us.html"
- When I move forward one page
- When I move backward one page
- When I reload
- Then I should be on homepage
- Then I should be on "/"
- Then the url should match "/contact-us.html"

11 steps. Docs: https://webship.co/docs/webship-js/2.0.x/step-definitions

## Steps

### Given I am an anonymous user

Clear cookies and navigate to the launch URL as an anonymous visitor.

```gherkin
Given I am an anonymous user
Given we are an anonymous user
Given an anonymous user
Given I am an anonymous user
Given we are an anonymous user
```

Pattern: `/^(I am |we are )?an anonymous user$/`

### Given I am on homepage

Open the homepage.

```gherkin
Given I am on homepage
Given I am on the homepage
Given I am on frontpage
Given I am on the frontpage
Given we are on homepage
Given we are on the frontpage
```

Pattern: `/^(I am |we are )?on( the)* (homepage|frontpage)$/`

### Given I am on "/about-us.html"

Open a specific page: a path is opened under the launch URL, an absolute `http://` or `https://` URL is opened as written.

```gherkin
Given I am on "/about-us.html"
Given I am on the "/about-us.html" page
Given we are on "/user/login"
Given we are on the "/contact-us.html" page
Given on "/about-us.html"
Given on the "/about-us.html" page
```

Pattern: `/^(I am |we are )*on( the)* "([^"]*)?"( page)*$/`

### When I go to homepage

Navigate to the homepage.

```gherkin
When I go to homepage
When I go to the homepage
When I navigate to the homepage
When navigating to the homepage
When navigating to homepage
When navigating to the frontpage
```

Pattern: `/^(I go |I navigate |we go |we navigate |navigating )?to( the)* (homepage|frontpage)$/`

### When I go to "/contact-us.html"

Navigate to a specific page: a path is opened under the launch URL, an absolute `http://` or `https://` URL is opened as written.

```gherkin
When I go to "/contact-us.html"
When I go to "/user/login"
When I navigate to "/admin/dashboard"
When navigating to "/products"
When we go to "/products"
When we navigate to "/terms"
```

Pattern: `/^(I go |I navigate |we go |we navigate |navigating )?to "([^"]*)?"$/`

### When I move forward one page

Moves forward one page in browser history.

```gherkin
When I move forward one page
When we move forward one page
And move forward one page
When I move backward one page
Then we move forward one page
```

Pattern: `/^(I |we )*move forward one page$/`

### When I move backward one page

Moves backward one page in browser history.

```gherkin
When I move backward one page
When we move backward one page
And move backward one page
When I follow "About Us"
Then we move backward one page
```

Pattern: `/^(I |we )*move backward one page$/`

### When I reload

Reloads the current page.

```gherkin
When I reload
And I reload the page
And we reload page
And we reload the page
When I press "Save"
```

Pattern: `/^(I |we )*reload( the)*( page)*$/`

### Then I should be on homepage

Assert that the current page is or is not the homepage: `launchUrl`, the address `launchUrl` redirects to (a language prefix such as "/en/"), or the address the browser showed once "I am on the homepage" or "I go to the homepage" had opened it (a home page that rewrites its own address). The query and the fragment do not count, nor a trailing slash. The step waits up to 5 seconds (the lookup length) for a navigation in progress (the back button, a redirect after a form). Any other page of the site is not the homepage; assert it with `I should be on "/path"`.

```gherkin
Then I should be on homepage
And I should be on the homepage
Then I should be on frontpage
And should be on the homepage
Then should be on homepage
And we should be on homepage
```

Pattern: `/^(I |we )*should( not)* be on( the)* (homepage|frontpage)$/`

### Then I should be on "/"

Assert that the current path is or is not equal to the specified path.

```gherkin
Then I should be on "/"
And I should be on "/user/login"
And I should be on "https://un.org"
Then we should be on the "/" page
And we should be on "/user/login"
Then should be on the "/user/reset" page
```

Pattern: `/^(I |we )*should( not)* be on( the)* "([^"]*)?"( page)*$/`

### Then the url should match "/contact-us.html"

Assert that the current URL matches or does not match a regex pattern.

```gherkin
Then the url should match "/contact-us.html"
Then the url should not match "/contact-us.html"
And the url should match "^https://"
Then the url should match "/user/[0-9]+"
And the url should not match "/admin"
```

Pattern: `/^(the )*url should( not)* match "([^"]*)?"$/`
