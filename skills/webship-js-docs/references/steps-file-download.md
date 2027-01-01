# Steps: file-download

> Source: webship-js 2.0.25 (npm, MIT), github.com/webship/webship-js branch 2.0.x, tests/step-definitions/file-download.steps.js. Generated 2027-01-01 by scripts/refresh-knowledge.sh.

## Contents

- When I download the file from the URL "/exports/users.csv"
- When I download the file from the link "Download report"
- Then the downloaded file should contain:
- Then the downloaded file name should be "report.pdf"
- Then the downloaded file name should contain "report"
- Then the downloaded file should be a zip archive containing the following files named:
- Then the downloaded file should be a zip archive containing the following files partially named:
- Then the downloaded file should be a zip archive not containing the following files partially named:

8 steps. Docs: https://webship.co/docs/webship-js/2.0.x/step-definitions

## Steps

### When I download the file from the URL "/exports/users.csv"

Download the file at a URL using the browser's request context. The result is captured on `this._lastDownload` for follow-up assertions.

```gherkin
When I download the file from the URL "/exports/users.csv"
When I download the file from the URL "https://example.com/doc.pdf"
And we download the file from the URL "/api/report?format=pdf"
When I download the file from the URL "/files/logo.svg"
When I download the file from the URL "/exports/data-2026.json"
```

Pattern: `/^(I |we )*download the file from the URL "([^"]*)"$/`

### When I download the file from the link "Download report"

Click a link by visible text and capture the resulting download.

```gherkin
When I download the file from the link "Download report"
When I download the file from the link "Export CSV"
And we download the file from the link "Get logo"
When I download the file from the link "Download archive"
When I download the file from the link "Export JSON"
```

Pattern: `/^(I |we )*download the file from the link "([^"]*)"$/`

### Then the downloaded file should contain:

Assert the most recent download's body contains an expected substring.

```gherkin
Then the downloaded file should contain:
Then the downloaded file should contain:
And the downloaded file should contain:
Then the downloaded file should contain:
Then the downloaded file should contain:
```

Pattern: `'the downloaded file should contain:'`

### Then the downloaded file name should be "report.pdf"

Assert the most recent download's filename equals an expected value.

```gherkin
Then the downloaded file name should be "report.pdf"
Then the downloaded file name should be "users.csv"
And the downloaded file name should be "logo.svg"
Then the downloaded file name should be "archive.zip"
Then the downloaded file name should be "data-2026.json"
```

Pattern: `'the downloaded file name should be {string}'`

### Then the downloaded file name should contain "report"

Assert the most recent download's filename contains a substring.

```gherkin
Then the downloaded file name should contain "report"
Then the downloaded file name should contain ".pdf"
And the downloaded file name should contain "2026"
Then the downloaded file name should contain "users"
Then the downloaded file name should contain "export"
```

Pattern: `'the downloaded file name should contain {string}'`

### Then the downloaded file should be a zip archive containing the following files named:

Assert the downloaded ZIP archive contains every listed file. A name matches a file by its full path in the archive ("reports/summary.csv") or by its file name alone ("summary.csv"). Other files may be present.

```gherkin
Then the downloaded file should be a zip archive containing the following files named:
Then the downloaded file should be a zip archive containing the following files named:
Then the downloaded file should be a zip archive containing the following files named:
Then the downloaded file should be a zip archive containing the following files named:
Then the downloaded file should be a zip archive containing the following files named:
```

Pattern: `'the downloaded file should be a zip archive containing the following files named:'`

### Then the downloaded file should be a zip archive containing the following files partially named:

Assert the downloaded ZIP contains, for every listed text, a file whose path in the archive contains it.

```gherkin
Then the downloaded file should be a zip archive containing the following files partially named:
Then the downloaded file should be a zip archive containing the following files partially named:
Then the downloaded file should be a zip archive containing the following files partially named:
Then the downloaded file should be a zip archive containing the following files partially named:
Then the downloaded file should be a zip archive containing the following files partially named:
```

Pattern: `'the downloaded file should be a zip archive containing the following files partially named:'`

### Then the downloaded file should be a zip archive not containing the following files partially named:

Assert the downloaded ZIP has no file whose path in the archive contains one of the listed texts.

```gherkin
Then the downloaded file should be a zip archive not containing the following files partially named:
Then the downloaded file should be a zip archive not containing the following files partially named:
Then the downloaded file should be a zip archive not containing the following files partially named:
Then the downloaded file should be a zip archive not containing the following files partially named:
Then the downloaded file should be a zip archive not containing the following files partially named:
```

Pattern: `'the downloaded file should be a zip archive not containing the following files partially named:'`
