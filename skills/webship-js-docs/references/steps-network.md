# Steps: network

> Source: webship-js 2.0.25 (npm, MIT), github.com/webship/webship-js branch 2.0.x, tests/step-definitions/network.steps.js. Generated 2027-01-01 by scripts/refresh-knowledge.sh.

## Contents

- Given the URL "**\/api/users" returns the JSON:
- Given the URL "**\/api/login" returns status 401 with body "Unauthorized"
- Given the URL "*.gif" is blocked
- Given the URL "**\/api/users" is delayed by 3000 ms
- Given the network is offline
- Given the network is online
- Given I start recording network requests
- Then /^a request to "([^"]*)" should have been made$/
- Then a GET request to "**\/api/users" should have been made
- Then /^no request to "([^"]*)" should have been made$/
- Given I start recording network requests

11 steps. Docs: https://webship.co/docs/webship-js/2.0.x/step-definitions

## Steps

### Given the URL "**\/api/users" returns the JSON:

Stub a URL pattern with a JSON response body.

```gherkin
Given the URL "**\/api/users" returns the JSON:
Given the URL "**\/api/me" returns the JSON:
Given the URL "**\/api/products?*" returns the JSON:
Given the URL "https://api.stripe.com/v1/charges" returns the JSON:
Given the URL "**\/api/feature-flags" returns the JSON:
```

Pattern: `/^the URL "([^"]*)" returns the JSON:$/`

### Given the URL "**\/api/login" returns status 401 with body "Unauthorized"

Stub a URL pattern with a status code and plain-text body.

```gherkin
Given the URL "**\/api/login" returns status 401 with body "Unauthorized"
Given the URL "**\/api/health" returns status 503
Given the URL "**\/api/users" returns status 500 with body "Database down"
Given the URL "**\/api/orders/*" returns status 404
Given the URL "**\/api/admin/*" returns status 403 with body "Forbidden"
```

Pattern: `/^the URL "([^"]*)" returns status (\d+)(?: with body "([^"]*)")?$/`

### Given the URL "*.gif" is blocked

" is blocked

```gherkin
Given the URL "*.gif" is blocked
Given the URL "**\/api/tracking" is blocked
```

Pattern: `/^the URL "([^"]*)" is blocked$/`

### Given the URL "**\/api/users" is delayed by 3000 ms

" is delayed by 1500 ms

```gherkin
Given the URL "**\/api/users" is delayed by 3000 ms
Given the URL "**\/api/heavy-report" is delayed by 5000 ms
Given the URL "*.png" is delayed by 500 ms
Given the URL "**\/api/checkout" is delayed by 2000 ms
```

Pattern: `/^the URL "([^"]*)" is delayed by (\d+) ?ms$/`

### Given the network is offline

Simulate offline mode for the rest of the scenario.

```gherkin
Given the network is offline
Given I am on the homepage
When the network is offline
Given the network is offline
Given the network is offline
```

Pattern: `/^the network is offline$/`

### Given the network is online

Restore network connectivity after `the network is offline`.

```gherkin
Given the network is online
When the network is offline
Given the network is online
When the network is online
Given the network is online
```

Pattern: `/^the network is online$/`

### Given I start recording network requests

Start recording every outgoing request for later assertion.

```gherkin
Given I start recording network requests
Given I start recording network requests
Given we start recording network requests
Given I start recording network requests
Given I start recording network requests
```

Pattern: `/^(I |we )*start recording network requests$/`

### Then /^a request to "([^"]*)" should have been made$/

" should have been made

```gherkin
```

Pattern: `/^a request to "([^"]*)" should have been made$/`

### Then a GET request to "**\/api/users" should have been made

Assert at least one HTTP-method-specific request was recorded.

```gherkin
Then a GET request to "**\/api/users" should have been made
Then a POST request to "**\/api/login" should have been made
Then a PUT request to "**\/api/users/1" should have been made
Then a PATCH request to "**\/api/orders/*" should have been made
Then a DELETE request to "**\/api/cart/items/*" should have been made
```

Pattern: `/^a (GET|POST|PUT|PATCH|DELETE) request to "([^"]*)" should have been made$/`

### Then /^no request to "([^"]*)" should have been made$/

" should have been made

```gherkin
```

Pattern: `/^no request to "([^"]*)" should have been made$/`

### Given I start recording network requests

Assert how many recorded requests match a URL pattern, and a method when one is named: exactly N, no more and no fewer. The check for a double submit: a Save button pressed twice must send one request.

```gherkin
Given I start recording network requests
Then exactly 1 POST request to "**\/api/track" should have been made
Then exactly 2 GET requests to "**\/api/items?page=*" should have been made
Then exactly 3 requests to "*.woff2" should have been made
Then exactly 0 requests to "**\/tracking" should have been made
```

Pattern: `/^exactly (\d+) (?:(GET|POST|PUT|PATCH|DELETE|HEAD|OPTIONS) )?requests? to "([^"]*)" should have been made$/`
