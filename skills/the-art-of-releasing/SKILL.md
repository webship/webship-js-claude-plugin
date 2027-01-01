---
name: the-art-of-releasing
description: Index of the book The Art of Releasing by Rajab Natshah - how to plan, gate, tag, publish and follow up a software release, with issues, merge requests, Checkpoints, release notes, changelogs, trains, security releases and rollbacks - with where to read each chapter on demand. Use when preparing or reviewing a release, deciding whether a tested build can ship, writing release notes or a changelog, or setting up release gates in CI.
license: MIT for this index. The book itself is copyright Rajab Natshah, all rights reserved, and is not included.
---

# The Art of Releasing (the book)

*The Art of Releasing*, by Rajab Natshah. Read online at https://webship.co/docs/books/the-art-of-releasing; source at https://github.com/webship/the-art-of-releasing.

This skill holds the book's index, not its text. Read a chapter on demand:

1. Pick the chapter from the table below or from [references/chapters.md](references/chapters.md) (each chapter with its sections).
2. Read it, in this order of preference:
   - the MCP resource `webshipjs://books/the-art-of-releasing/<chapter file>` when the plugin's server is connected;
   - the raw file `https://raw.githubusercontent.com/webship/the-art-of-releasing/1.0.x/chapters/<chapter file>.md` with a web fetch;
   - the chapter page online, linked in [references/chapters.md](references/chapters.md).
3. Cite the chapter when you use it ("The Art of Releasing, Chapter 7").

## Where to look

| Question | Chapter |
| --- | --- |
| Which gates come before the tag | 7 (pre-release gates) |
| Release day: green CI on the commit, the tag, publishing | 8 |
| After the tag: close issues, back to DEV, changelog | 9 |
| How tests fit a release: unit, install, update paths, functional acceptance | 11 |
| The plan issue and the release notes | 5, 6 |
| Issue titles, bodies, Checkpoints, commit messages | 13-16 |
| Trains, LTS, many platforms | 10, 12, 25 |
| Security releases, rollbacks and metrics | 24, 26 |
| Templates and changelogs | 27, 31 |

For a webship-js suite as a release gate, see also the **automated-functional-testing** skill, `references/release-gates.md`.

## Chapters

<!-- GENERATED:START -->
Book branch 1.0.x, 37 files, indexed 2027-01-01.

| Chapter | File |
| --- | --- |
| Dedication and Acknowledgments | `acknowledgments` |
| Appendix A: Links: Release Notes, Processes and Security by Ecosystem | `appendix-a-links` |
| Appendix B: Glossary | `appendix-b-glossary` |
| Appendix C: Further Reading | `appendix-c-further-reading` |
| About the Author | `appendix-d-about-the-author` |
| Appendix D: Copyable Files | `appendix-e-copyable-files` |
| Chapter 1: What a Release Is | `ch01-what-a-release-is` |
| Chapter 2: The Reader of a Release Note | `ch02-the-reader-of-a-release-note` |
| Chapter 3: Trust: Calendars, Support Windows and Honest Stability | `ch03-trust-calendars-and-support` |
| Chapter 4: Learning from Release Notes | `ch04-learning-from-release-notes` |
| Chapter 5: The Plan Issue | `ch05-the-plan-issue` |
| Chapter 6: Writing the Release Notes | `ch06-writing-the-release-notes` |
| Chapter 7: Pre-Release: The Gates Before the Tag | `ch07-pre-release-gates` |
| Chapter 8: The Release: Tag, Package, Publish | `ch08-the-release` |
| Chapter 9: Post-Release and Back to DEV | `ch09-post-release-and-back-to-dev` |
| Chapter 10: Ladders, Lines and Weekly Trains | `ch10-ladders-lines-and-weekly-trains` |
| Chapter 11: Testing Every Part | `ch11-testing-every-part` |
| Chapter 12: Releasing for Many Platforms | `ch12-releasing-for-many-platforms` |
| Chapter 13: Notifications and the Issue Title | `ch13-notifications-and-the-issue-title` |
| Chapter 14: The Issue Body and Its Templates | `ch14-the-issue-body-and-templates` |
| Chapter 15: Checkpoints | `ch15-checkpoints` |
| Chapter 16: Commit Messages | `ch16-commit-messages` |
| Chapter 17: The Standards Question | `ch17-the-standards-question` |
| Chapter 18: Languages and Runtimes | `ch18-languages-and-runtimes` |
| Chapter 19: CMSs and Web Frameworks | `ch19-cms-and-frameworks` |
| Chapter 20: UI Libraries, Developer Tools and Applications | `ch20-ui-tools-and-applications` |
| Chapter 21: Operating Systems, Mobile and Browsers | `ch21-operating-systems-mobile-browsers` |
| Chapter 22: Big Companies, Foundations and the Public Sector | `ch22-companies-foundations-public-sector` |
| Chapter 23: Credit Where It Is Due | `ch23-credit-and-community` |
| Chapter 24: Security Releases | `ch24-security-releases` |
| Chapter 25: Long-Term Support and Release Trains | `ch25-lts-and-release-trains` |
| Chapter 26: Rollbacks, Staged Rollouts and Release Metrics | `ch26-rollbacks-rollouts-and-metrics` |
| Chapter 27: Templates You Can Copy | `ch27-templates-you-can-copy` |
| Chapter 28: The Issue and Work-Item Methods | `ch28-the-issue-and-work-item-methods` |
| Chapter 29: The Merge Request Method | `ch29-the-merge-request-method` |
| Chapter 30: The Release Methods | `ch30-the-release-methods` |
| Chapter 31: Keeping a Changelog | `ch31-keeping-a-changelog` |
<!-- GENERATED:END -->
