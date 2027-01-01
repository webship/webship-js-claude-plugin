# Steps: debug

> Source: webship-js 2.0.25 (npm, MIT), github.com/webship/webship-js branch 2.0.x, tests/step-definitions/debug.steps.js. Generated 2027-01-01 by scripts/refresh-knowledge.sh.

2 steps. Docs: https://webship.co/docs/webship-js/2.0.x/step-definitions

## Steps

### Then print current URL

Print the current page URL to console (debug).

```gherkin
Then print current URL
When print current URL
And print current URL
Given I am on "/about-us.html"
When I press "Search"
```

Pattern: `/^print current URL$/`

### Then print last response

Print the full page HTML (last response) to console (debug).

```gherkin
Then print last response
When print last response
And print last response
Given I am on "/about-us.html"
When I follow "Contact"
```

Pattern: `/^print last response$/`
