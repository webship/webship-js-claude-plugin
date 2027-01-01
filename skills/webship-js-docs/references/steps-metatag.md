# Steps: metatag

> Source: webship-js 2.0.25 (npm, MIT), github.com/webship/webship-js branch 2.0.x, tests/step-definitions/metatag.steps.js. Generated 2027-01-01 by scripts/refresh-knowledge.sh.

3 steps. Docs: https://webship.co/docs/webship-js/2.0.x/step-definitions

## Steps

### Then the meta tag should exist with the following attributes:

Assert at least one `<meta>` tag matches every attribute in the data table.

```gherkin
Then the meta tag should exist with the following attributes:
Then the meta tag should exist with the following attributes:
And the meta tag should exist with the following attributes:
Then the meta tag should exist with the following attributes:
Then the meta tag should exist with the following attributes:
```

Pattern: `'the meta tag should exist with the following attributes:'`

### Then the meta tag should not exist with the following attributes:

Assert NO `<meta>` tag matches every attribute in the data table.

```gherkin
Then the meta tag should not exist with the following attributes:
Then the meta tag should not exist with the following attributes:
And the meta tag should not exist with the following attributes:
Then the meta tag should not exist with the following attributes:
Then the meta tag should not exist with the following attributes:
```

Pattern: `'the meta tag should not exist with the following attributes:'`

### Then the "description" meta tag should not contain any HTML tags

Assert the `content` attribute of a named meta tag contains no HTML markup. Useful for description / open-graph fields that should render as plain text.

```gherkin
Then the "description" meta tag should not contain any HTML tags
Then the "og:title" meta tag should not contain any HTML tags
And the "twitter:description" meta tag should not contain any HTML tags
Then the "keywords" meta tag should not contain any HTML tags
Then the "author" meta tag should not contain any HTML tags
```

Pattern: `'the {string} meta tag should not contain any HTML tags'`
