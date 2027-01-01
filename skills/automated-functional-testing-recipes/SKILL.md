---
name: automated-functional-testing-recipes
description: Index of the book Automated Functional Testing Recipes by Rajab Natshah - hundreds of numbered recipes for behaviour-driven acceptance testing with webship-js, Playwright and Cucumber.js - with where to read each chapter on demand. Use to find the recipe for a testing problem (Gherkin, forms, waits, modals, tables, logins, API, browsers, responsive, visual, accessibility, custom steps, hooks, suite design, flaky tests, debugging, CI, AI agents), or when a user asks what the book says.
license: MIT for this index. The book itself is copyright Rajab Natshah, all rights reserved, and is not included.
---

# Automated Functional Testing Recipes (the book)

*Automated Functional Testing Recipes: Behaviour-Driven Acceptance Testing*, by Rajab Natshah. Read online at https://webship.co/docs/books/automated-functional-testing-recipes; source at https://github.com/webship/automated-functional-testing-recipes.

This skill holds the book's index, not its text. Read a chapter on demand:

1. Find the recipe: [references/recipes.md](references/recipes.md) lists every recipe by number and title, under its chapter file.
2. Read the chapter, in this order of preference:
   - the MCP resource `webshipjs://books/automated-functional-testing-recipes/<chapter file>` when the plugin's server is connected;
   - the raw file `https://raw.githubusercontent.com/webship/automated-functional-testing-recipes/1.1.x/chapters/<chapter file>.md` with a web fetch;
   - the chapter page online, linked in [references/chapters.md](references/chapters.md).
3. Cite the recipe by number when you use it ("Recipe 199").
4. Check [references/book-notes.md](references/book-notes.md) for fixes not yet in the book.

## Where to look

| Topic | Chapters (recipes) |
| --- | --- |
| BDD, Gherkin, first suite | ch01-ch04 (1-30) |
| Navigation, forms, waits, modals, tables | ch05-ch09 (31-102) |
| Logins, API, browsers, responsive | ch10-ch13 (103-147) |
| Screenshots, accessibility | ch14-ch15 (148-158) |
| The World, custom steps, hooks | ch16-ch18 (159-177) |
| Suite design, patterns, flaky tests, debugging, maintenance, speed, CI | ch19-ch25 (178-224) |
| CMS, SPA, a complete suite, AI | ch26-ch29 (225-237) |
| Best practices, the AI agent and plugin | ch30-ch31 (238-263) |
| The step reference, selectors, SPDD, web-first, iframes, clock, network, downloads, XML/YAML, pointer, fields, JavaScript errors, CI providers, video | ch32-ch46 |
| Lessons from a large distribution, storage and cookies, reference patterns, patterns and anti-patterns, the TDD/BDD canon | ch47-ch51 |

## Chapters

<!-- GENERATED:START -->
Book branch 1.1.x, 56 files, 684 recipes, indexed 2027-01-01.

| Chapter | Recipes | File |
| --- | --- | --- |
| Dedication and Acknowledgments | - | `acknowledgments` |
| Appendix A: Why Playwright Won -- The Journey from Nightwatch.js | - | `appendix-a-nightwatch-vs-playwright` |
| Appendix B: webship-js Step Definition Quick Reference | - | `appendix-b-quick-reference` |
| About the Authors | - | `appendix-c-about-author` |
| Appendix D: Further Reading | - | `appendix-d-further-reading` |
| Chapter 1: The World of BDD | - | `ch01-the-world-of-bdd` |
| Chapter 2: Setting Up webship-js | - | `ch02-setting-up-webship-js` |
| Chapter 3: Gherkin Deep Dive | 1-20 | `ch03-gherkin-deep-dive` |
| Chapter 4: Your First Real Test Suite | 21-30 | `ch04-first-real-test-suite` |
| Chapter 5: Navigation Recipes | 31-44 | `ch05-navigation-recipes` |
| Chapter 6: Form Testing Recipes | 45-66 | `ch06-form-testing-recipes` |
| Chapter 7: Waiting and Dynamic Content | 67-73 | `ch07-waiting-dynamic-content` |
| Chapter 8: Modal and Dialog Testing | 74-88 | `ch08-modal-dialog-testing` |
| Chapter 9: Table and List Testing | 89-102 | `ch09-table-list-testing` |
| Chapter 10: Authentication and Authorization Testing | 103-115 | `ch10-authentication-authorization` |
| Chapter 11: API Testing Recipes | 116-133 | `ch11-api-testing-recipes` |
| Chapter 12: Multi-Browser Testing | 134-142 | `ch12-multi-browser-testing` |
| Chapter 13: Responsive and Mobile Testing | 143-147 | `ch13-responsive-mobile-testing` |
| Chapter 14: Screenshot and Visual Testing | 148-153 | `ch14-screenshot-visual-testing` |
| Chapter 15: Accessibility Testing | 154-158 | `ch15-accessibility-testing` |
| Chapter 16: The PlaywrightWorld Deep Dive | 159-161 | `ch16-playwrightworld-deep-dive` |
| Chapter 17: Writing Custom Step Definitions | 162-170 | `ch17-custom-step-definitions` |
| Chapter 18: Hooks and Lifecycle | 171-177 | `ch18-hooks-lifecycle` |
| Chapter 19: Organizing a Large Test Suite | 178-185 | `ch19-organizing-large-test-suite` |
| Chapter 20: Design Patterns for Tests | 186-191 | `ch20-design-patterns-for-tests` |
| Chapter 21: When Tests Go Bad | 192-203 | `ch21-when-tests-go-bad` |
| Chapter 22: Debugging Techniques | 204-210 | `ch22-debugging-techniques` |
| Chapter 23: Test Maintenance | 211-215 | `ch23-test-maintenance` |
| Chapter 24: Performance Optimization | 216-219 | `ch24-performance-optimization` |
| Chapter 25: CI/CD Integration | 220-224 | `ch25-cicd-integration` |
| Chapter 26: Testing CMS Applications | 225-229 | `ch26-testing-cms-applications` |
| Chapter 27: Testing Single-Page Applications | 230-234 | `ch27-testing-spa` |
| Chapter 28: Building a Complete Test Suite | - | `ch28-complete-test-suite` |
| Chapter 29: BDD in the Age of AI | 235-237 | `ch29-bdd-age-of-ai` |
| Chapter 30: Best Practices and Pro Tips | 238-245 | `ch30-best-practices-pro-tips` |
| Chapter 31: The Webship-js AI Agent Ecosystem | 246-263 | `ch31-webship-js-ai-agent-ecosystem` |
| Chapter 32: Real-World Testing -- International and Enterprise Websites | 264-279 | `ch32-real-world-testing-international-sites` |
| Chapter 33: The Complete Step Definition Reference with Examples | 280-334 | `ch33-complete-step-definition-reference` |
| Chapter 34: Advanced Selectors -- Named Locators, Spatial Relations, Viewports | 310-320 | `ch34-advanced-selectors` |
| Chapter 35: Structured Prompt-Driven Development with Webship-js | 336-342 | `ch35-spdd-webship` |
| Chapter 36: Web-First Assertions | 343-354 | `ch36-web-first-assertions` |
| Chapter 37: Iframe Testing | 355-364 | `ch37-iframe-testing` |
| Chapter 38: Clock Mocking and Time Travel | 365-374 | `ch38-clock-mocking` |
| Chapter 39: Network Mocking and Request Recording | 375-386 | `ch39-network-mocking` |
| Chapter 40: File Downloads and Video Recording | 387-396 | `ch40-downloads-video` |
| Chapter 41: XML and YAML Response Testing | 397-408 | `ch41-xml-yaml-testing` |
| Chapter 42: Pointer Actions, Drag and Drop, Keyboard | 409-418 | `ch42-pointer-actions` |
| Chapter 43: Advanced Field Types | 419-428 | `ch43-advanced-field-types` |
| Chapter 44: JavaScript Errors and Tester-Friendly Error Handling | 429-450 | `ch44-javascript-and-friendly-errors` |
| Chapter 45: CI/CD Provider Deep-Dive | 451-470 | `ch45-cicd-providers` |
| Chapter 46: Video Recording Deep-Dive | 511-525 | `ch46-video-recording` |
| Chapter 47: Lessons from a Large Distribution | 526-560 | `ch47-lessons-from-a-large-distribution` |
| Chapter 48: Storage, Cookies, and Selectors -- Deep Dive | 566-600 | `ch48-storage-cookies-selectors` |
| Chapter 49: Reference Patterns Library | 601-675 | `ch49-reference-patterns` |
| Chapter 50: Patterns vs Anti-Patterns | 676-700 | `ch50-patterns-vs-antipatterns` |
| Chapter 51: Foundations -- Wisdom From the TDD and BDD Canon | 701-750 | `ch51-tdd-bdd-canon` |
<!-- GENERATED:END -->
