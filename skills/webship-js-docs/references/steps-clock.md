# Steps: clock

> Source: webship-js 2.0.25 (npm, MIT), github.com/webship/webship-js branch 2.0.x, tests/step-definitions/clock.steps.js. Generated 2027-01-01 by scripts/refresh-knowledge.sh.

## Contents

- Given the system time is "2026-05-08T10:00:00Z"
- When I advance the clock by 500 ms
- When I advance the clock by 30 seconds
- When I advance the clock by 5 minutes
- When I pause the clock
- When I resume the clock
- When I set the system time to "2026-05-08T12:30:00Z"

7 steps. Docs: https://webship.co/docs/webship-js/2.0.x/step-definitions

## Steps

### Given the system time is "2026-05-08T10:00:00Z"

Install a fake clock anchored at an ISO 8601 instant.

```gherkin
Given the system time is "2026-05-08T10:00:00Z"
Given the system time is "2026-01-01T00:00:00Z"
Given the system time is "2026-12-31T23:59:55Z"
Given the system time is "2026-05-08T10:00:00Z"
Given the system time is "2026-07-04T12:00:00-04:00"
```

Pattern: `/^the system time is "([^"]*)"$/`

### When I advance the clock by 500 ms

Advance the fake clock forward by N milliseconds.

```gherkin
When I advance the clock by 500 ms
When I advance the clock by 1500 ms
When we advance the clock by 250 ms
And I advance the clock by 100 ms
When I advance the clock by 60000 ms
```

Pattern: `/^(I |we )*advance the clock by (\d+) ?ms$/`

### When I advance the clock by 30 seconds

Advance the fake clock forward by N seconds.

```gherkin
When I advance the clock by 30 seconds
When I advance the clock by 5 seconds
When we advance the clock by 1 second
And I advance the clock by 10 seconds
When I advance the clock by 90 seconds
```

Pattern: `/^(I |we )*advance the clock by (\d+) seconds?$/`

### When I advance the clock by 5 minutes

Advance the fake clock forward by N minutes.

```gherkin
When I advance the clock by 5 minutes
When I advance the clock by 1 minute
When we advance the clock by 14 minutes
And I advance the clock by 30 minutes
When I advance the clock by 60 minutes
```

Pattern: `/^(I |we )*advance the clock by (\d+) minutes?$/`

### When I pause the clock

Pause the fake clock.

```gherkin
When I pause the clock
When I pause the clock
When we pause the clock
And I pause the clock
When I pause the clock
```

Pattern: `/^(I |we )*pause the clock$/`

### When I resume the clock

Resume the fake clock.

```gherkin
When I resume the clock
When I resume the clock
When we resume the clock
And I resume the clock
When I resume the clock
```

Pattern: `/^(I |we )*resume the clock$/`

### When I set the system time to "2026-05-08T12:30:00Z"

Set the fake clock to a specific time.

```gherkin
When I set the system time to "2026-05-08T12:30:00Z"
When I set the system time to "2026-12-31T23:59:55Z"
When we set the system time to "2026-01-01T00:00:00Z"
And I set the system time to "2026-07-04T08:00:00-04:00"
When I set the system time to "2027-01-01T00:00:00Z"
```

Pattern: `/^(I |we )*set the system time to "([^"]*)"$/`
