# @webship-js/meilisearch-steps

> Source: @webship-js/meilisearch-steps 2.0.2 (npm, MIT), https://github.com/webship/meilisearch-steps. Generated 2027-01-01 by scripts/refresh-knowledge.sh.

## Contents

- Given I am on the search engine's dashboard with the master key
- When I choose the index "books" in the search engine's dashboard
- When I search the search engine's dashboard for "lighthous"
- Then the search engine's dashboard should show the hit "The Winter Lighthouse"
- Then the search engine's dashboard should show no results
- Then the search engine's dashboard should have sent no request outside its address
- Given the search engine has the index "books" with the documents of "demo/books.json"
- When I delete the index "books" from the search engine
- Then the search engine should have the index "books"
- Given the search engine's index "books" has the filterable attributes "genre, year"
- Given the search engine's index "books" has the synonyms "tale" for "story, fable"
- When I search the search engine's index "books" for "lighthouse"
- Then the search engine should find "The Winter Lighthouse" in its "title"
- Then the search engine's first hit should have "2026" in its "year"
- Then the search engine's facet "genre" should count 7 for "mystery"
- Then the search engine should highlight "Lighthouse" in its "title"
- Given the search engine has a key "reader" that may only "search" on "books"
- When I send the search engine "POST /indexes/books/search" with the key "reader"
- When I send the search engine "GET /indexes" without a key
- Then the search engine should answer 401 "missing_authorization_header"
- Then the search engine should be available
- Then the search engine's version should be "1.59"

Cucumber step definitions for the Meilisearch search engine, a plugin for webship-js (Playwright and Cucumber): steps that make indexes from JSON documents and wait for their tasks, set their filterable, sortable and searchable attributes and synonyms, search through the REST API (hits, filters, sort, facets, highlighting), search in the engine's own dashboard, make keys with limited rights and read their refusals, and check the server's health and version, every key kept out of messages and failures.

- Install: `npm install --save-dev @webship-js/meilisearch-steps`
- npm: https://www.npmjs.com/package/@webship-js/meilisearch-steps
- Source: https://github.com/webship/meilisearch-steps
- Docs: https://webship.co/docs/webship-js/2.0.x/meilisearch-step-definitions
- Load it: add `'node_modules/@webship-js/meilisearch-steps/tests/step-definitions/*.steps.js'` to `require` in cucumber.js, after the webship-js steps (the pack's README has the details).

## Steps (22)

### Given I am on the search engine's dashboard with the master key

Open the dashboard and give it the master key (in memory, never in the step's words), then wait until it lists the indexes. The errors it logs before the key is in are allowed here only.

```gherkin
Given I am on the search engine's dashboard with the master key
Given we are on the search engine's dashboard with the master key
And I am on the search engine's dashboard with the master key
When I am on the search engine's dashboard with the master key
* I am on the search engine's dashboard with the master key
```

Pattern: `/^(?:I am|we are) on the search engine's dashboard with the master key$/`

Docs: https://webship.co/docs/webship-js/2.0.x/meilisearch-step-definitions/given-i-am-on-the-search-engine-s-dashboard-with-the-master-key

### When I choose the index "books" in the search engine's dashboard

Choose an index in the dashboard's index list; the dashboard then searches it. Its 400 for a search of no index, logged since the dashboard opened, is allowed here only.

```gherkin
When I choose the index "books" in the search engine's dashboard
When we choose the index "webship-books" in the search engine's dashboard
And I choose the index "movies" in the search engine's dashboard
Given I choose the index "books" in the search engine's dashboard
And we choose the index "products" in the search engine's dashboard
```

Pattern: `/^(?:I|we) choose the index "([^"]+)" in the search engine's dashboard$/`

Docs: https://webship.co/docs/webship-js/2.0.x/meilisearch-step-definitions/when-i-choose-the-index-in-the-search-engine-s-dashboard

### When I search the search engine's dashboard for "lighthous"

Type a search in the dashboard's search box, and wait for its answer.

```gherkin
When I search the search engine's dashboard for "lighthous"
When we search the search engine's dashboard for "garden"
And I search the search engine's dashboard for "zzzqqxx"
Given I search the search engine's dashboard for "harbour"
And we search the search engine's dashboard for "archive"
```

Pattern: `/^(?:I|we) search the search engine's dashboard for "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/meilisearch-step-definitions/when-i-search-the-search-engine-s-dashboard-for

### Then the search engine's dashboard should show the hit "The Winter Lighthouse"

The dashboard shows a hit with a title (or any field's value, as a whole).

```gherkin
Then the search engine's dashboard should show the hit "The Winter Lighthouse"
And the search engine's dashboard should show the hit "The Quiet Garden"
Then the search engine's dashboard should show the hit "The Copper Harbour"
And the search engine's dashboard should show the hit "The Paper Archive"
* the search engine's dashboard should show the hit "The Open Lighthouse"
```

Pattern: `/^the search engine's dashboard should show the hit "([^"]+)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/meilisearch-step-definitions/then-the-search-engine-s-dashboard-should-show-the-hit

### Then the search engine's dashboard should show no results

The dashboard says its search found nothing.

```gherkin
Then the search engine's dashboard should show no results
And the search engine's dashboard should show no results
Then the search engine's dashboard should show no results
And the search engine's dashboard should show no results
* the search engine's dashboard should show no results
```

Pattern: `/^the search engine's dashboard should show no results$/`

Docs: https://webship.co/docs/webship-js/2.0.x/meilisearch-step-definitions/then-the-search-engine-s-dashboard-should-show-no-results

### Then the search engine's dashboard should have sent no request outside its address

Every request the page sent in the scenario went to the search engine's own address: nothing to another site (its links to a cloud service, a data export and a newsletter are never followed).

```gherkin
Then the search engine's dashboard should have sent no request outside its address
And the search engine's dashboard should have sent no request outside its address
Then the search engine's dashboard should have sent no request outside its address
And the search engine's dashboard should have sent no request outside its address
* the search engine's dashboard should have sent no request outside its address
```

Pattern: `/^the search engine's dashboard should have sent no request outside its address$/`

Docs: https://webship.co/docs/webship-js/2.0.x/meilisearch-step-definitions/then-the-search-engine-s-dashboard-should-have-sent-no-request-outside-its-addre

### Given the search engine has the index "books" with the documents of "demo/books.json"

The search engine has an index with the documents of a JSON file (an array of documents, its path from the project's root), made afresh and waited for; it is deleted at the scenario's end.

```gherkin
Given the search engine has the index "books" with the documents of "demo/books.json"
And the search engine has the index "webship-books" with the documents of "demo/books.json"
Given the search engine has the index "movies" with the documents of "tests/data/movies.json"
And the search engine has the index "products" with the documents of "fixtures/products.json"
* the search engine has the index "books" with the documents of "demo/books.json"
```

Pattern: `/^the search engine has the index "([^"]+)" with the documents of "([^"]+)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/meilisearch-step-definitions/given-the-search-engine-has-the-index-with-the-documents-of

### When I delete the index "books" from the search engine

Delete an index, and wait for its task.

```gherkin
When I delete the index "books" from the search engine
When we delete the index "webship-books" from the search engine
And I delete the index "movies" from the search engine
Given I delete the index "products" from the search engine
And we delete the index "books" from the search engine
```

Pattern: `/^(?:I|we) delete the index "([^"]+)" from the search engine$/`

Docs: https://webship.co/docs/webship-js/2.0.x/meilisearch-step-definitions/when-i-delete-the-index-from-the-search-engine

### Then the search engine should have the index "books"

The search engine has an index, with so many documents when said, or has not.

```gherkin
Then the search engine should have the index "books"
Then the search engine should have the index "books" with 50 documents
Then the search engine should not have the index "books"
And the search engine should have the index "movies" with 12 documents
* the search engine should not have the index "products"
```

Pattern: `/^the search engine should (not )?have the index "([^"]+)"(?: with (\d+) documents)?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/meilisearch-step-definitions/then-the-search-engine-should-have-the-index

### Given the search engine's index "books" has the filterable attributes "genre, year"

An index's filterable, sortable or searchable attributes, set and waited for.

```gherkin
Given the search engine's index "books" has the filterable attributes "genre, year"
And the search engine's index "books" has the sortable attributes "year, rating"
Given the search engine's index "books" has the searchable attributes "title, blurb"
And the search engine's index "movies" has the filterable attributes "genre"
* the search engine's index "books" has the sortable attributes "pages"
```

Pattern: `/^the search engine's index "([^"]+)" has the (filterable|sortable|searchable) attributes "([^"]+)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/meilisearch-step-definitions/given-the-search-engine-s-index-has-the-filterable-attributes

### Given the search engine's index "books" has the synonyms "tale" for "story, fable"

An index's synonyms: a word and the words it stands for (both ways when they say each other), set and waited for.

```gherkin
Given the search engine's index "books" has the synonyms "tale" for "story, fable"
And the search engine's index "books" has the synonyms "lantern" for "lamp"
Given the search engine's index "movies" has the synonyms "film" for "movie"
And the search engine's index "books" has the synonyms "harbour" for "harbor, port"
* the search engine's index "books" has the synonyms "kitchen" for "cookery"
```

Pattern: `/^the search engine's index "([^"]+)" has the synonyms "([^"]+)" for "([^"]+)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/meilisearch-step-definitions/given-the-search-engine-s-index-has-the-synonyms-for

### When I search the search engine's index "books" for "lighthouse"

Search an index through the REST API: a query, with a filter, a sort and facets when said; every attribute highlighted. The answer is read by the next steps.

```gherkin
When I search the search engine's index "books" for "lighthouse"
When I search the search engine's index "books" for "harbour" filtered by "genre = mystery"
And I search the search engine's index "books" for "" sorted by "year:desc"
When I search the search engine's index "books" for "" with the facets "genre"
When we search the search engine's index "books" for "garden" filtered by "year > 2000" sorted by "rating:desc"
```

Pattern: `/^(?:I|we) search the search engine's index "([^"]+)" for "([^"]*)"(?: filtered by "([^"]+)")?(?: sorted by "([^"]+)")?(?: with the facets "([^"]+)")?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/meilisearch-step-definitions/when-i-search-the-search-engine-s-index-for

### Then the search engine should find "The Winter Lighthouse" in its "title"

The last search found a document whose field has a value (as a whole), or found nothing, or so many documents.

```gherkin
Then the search engine should find "The Winter Lighthouse" in its "title"
Then the search engine should find nothing
Then the search engine should find 4 documents
And the search engine should find "mystery" in its "genre"
* the search engine should find 50 documents
```

Pattern: `/^the search engine should find (?:"([^"]+)" in its "([^"]+)"|nothing|(\d+) documents?)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/meilisearch-step-definitions/then-the-search-engine-should-find-in-its

### Then the search engine's first hit should have "2026" in its "year"

The first hit of the last search, by a field's value in order: the sort read from the hits.

```gherkin
Then the search engine's first hit should have "2026" in its "year"
And the search engine's first hit should have "5" in its "rating"
Then the search engine's first hit should have "The Winter Lighthouse" in its "title"
And the search engine's first hit should have "mystery" in its "genre"
* the search engine's first hit should have "1990" in its "year"
```

Pattern: `/^the search engine's first hit should have "([^"]+)" in its "([^"]+)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/meilisearch-step-definitions/then-the-search-engine-s-first-hit-should-have-in-its

### Then the search engine's facet "genre" should count 7 for "mystery"

The facets of the last search count so many documents for a value.

```gherkin
Then the search engine's facet "genre" should count 7 for "mystery"
And the search engine's facet "genre" should count 3 for "poetry"
Then the search engine's facet "year" should count 2 for "2001"
And the search engine's facet "genre" should count 0 for "opera"
* the search engine's facet "genre" should count 5 for "travel"
```

Pattern: `/^the search engine's facet "([^"]+)" should count (\d+) for "([^"]+)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/meilisearch-step-definitions/then-the-search-engine-s-facet-should-count-7-for

### Then the search engine should highlight "Lighthouse" in its "title"

The last search highlighted a text in a field of a hit (<em>…</em> in its _formatted copy).

```gherkin
Then the search engine should highlight "Lighthouse" in its "title"
And the search engine should highlight "garden" in its "blurb"
Then the search engine should highlight "Harbour" in its "title"
And the search engine should highlight "mystery" in its "genre"
* the search engine should highlight "Archive" in its "title"
```

Pattern: `/^the search engine should highlight "([^"]+)" in its "([^"]+)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/meilisearch-step-definitions/then-the-search-engine-should-highlight-in-its

### Given the search engine has a key "reader" that may only "search" on "books"

The search engine has a key that may only do some actions on some indexes, made with the master key; its value is kept in memory for the scenario and never shown, and the key is deleted at the scenario's end.

```gherkin
Given the search engine has a key "reader" that may only "search" on "books"
And the search engine has a key "writer" that may only "documents.add, documents.delete" on "books"
Given the search engine has a key "stats" that may only "stats.get" on "*"
And the search engine has a key "movies-reader" that may only "search" on "movies"
* the search engine has a key "reader" that may only "search, documents.get" on "books, movies"
```

Pattern: `/^the search engine has a key "([^"]+)" that may only "([^"]+)" on "([^"]+)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/meilisearch-step-definitions/given-the-search-engine-has-a-key-that-may-only-on

### When I send the search engine "POST /indexes/books/search" with the key "reader"

Send the search engine a request with a key the scenario made (by its name); the answer is read by the next step. A body, when given, is JSON.

```gherkin
When I send the search engine "POST /indexes/books/search" with the key "reader"
When I send the search engine "DELETE /indexes/books" with the key "reader"
When we send the search engine "GET /stats" with the key "stats"
And I send the search engine "POST /indexes/books/documents" with the key "reader" and the body "[]"
When I send the search engine "POST /indexes/books/search" with the key "reader" and the body "{\"q\": \"garden\"}"
```

Pattern: `/^(?:I|we) send the search engine "(GET|POST|PUT|PATCH|DELETE) (\/[^"]*)" with the key "([^"]+)"(?: and the body "((?:[^"\\]|\\.)*)")?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/meilisearch-step-definitions/when-i-send-the-search-engine-with-the-key

### When I send the search engine "GET /indexes" without a key

Send the search engine a request with its master key, or with no key at all; the answer is read by the next step.

```gherkin
When I send the search engine "GET /indexes" without a key
When I send the search engine "GET /stats" with the master key
And we send the search engine "GET /keys" without a key
When I send the search engine "POST /indexes/books/search" without a key
When we send the search engine "GET /version" with the master key
```

Pattern: `/^(?:I|we) send the search engine "(GET|POST|PUT|PATCH|DELETE) (\/[^"]*)" (with the master key|without a key)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/meilisearch-step-definitions/when-i-send-the-search-engine-without-a-key

### Then the search engine should answer 401 "missing_authorization_header"

The last answer of the search engine: its status, and its error code when said.

```gherkin
Then the search engine should answer 401 "missing_authorization_header"
Then the search engine should answer 403 "invalid_api_key"
Then the search engine should answer 200
And the search engine should answer 202
* the search engine should answer 404 "index_not_found"
```

Pattern: `/^the search engine should answer (\d{3})(?: "([^"]+)")?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/meilisearch-step-definitions/then-the-search-engine-should-answer-401

### Then the search engine should be available

The search engine answers its health check: available.

```gherkin
Then the search engine should be available
And the search engine should be available
Given the search engine should be available
Then the search engine should be available
* the search engine should be available
```

Pattern: `/^the search engine should be available$/`

Docs: https://webship.co/docs/webship-js/2.0.x/meilisearch-step-definitions/then-the-search-engine-should-be-available

### Then the search engine's version should be "1.59"

The search engine's version starts with a line ("1.59" or "1.59.0").

```gherkin
Then the search engine's version should be "1.59"
And the search engine's version should be "1.55.1"
Then the search engine's version should be "1"
And the search engine's version should be "1.59.0"
* the search engine's version should be "1.55"
```

Pattern: `/^the search engine's version should be "([^"]+)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/meilisearch-step-definitions/then-the-search-engine-s-version-should-be
