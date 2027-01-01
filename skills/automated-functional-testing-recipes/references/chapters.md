# Chapters

> Source: github.com/webship/automated-functional-testing-recipes branch 1.1.x (f57755b8f7cf), all rights reserved: titles and links only. Generated 2027-01-01 by scripts/refresh-knowledge.sh.

## Contents

- Dedication and Acknowledgments
- Appendix A: Why Playwright Won -- The Journey from Nightwatch.js
- Appendix B: webship-js Step Definition Quick Reference
- About the Authors
- Appendix D: Further Reading
- Chapter 1: The World of BDD
- Chapter 2: Setting Up webship-js
- Chapter 3: Gherkin Deep Dive
- Chapter 4: Your First Real Test Suite
- Chapter 5: Navigation Recipes
- Chapter 6: Form Testing Recipes
- Chapter 7: Waiting and Dynamic Content
- Chapter 8: Modal and Dialog Testing
- Chapter 9: Table and List Testing
- Chapter 10: Authentication and Authorization Testing
- Chapter 11: API Testing Recipes
- Chapter 12: Multi-Browser Testing
- Chapter 13: Responsive and Mobile Testing
- Chapter 14: Screenshot and Visual Testing
- Chapter 15: Accessibility Testing
- Chapter 16: The PlaywrightWorld Deep Dive
- Chapter 17: Writing Custom Step Definitions
- Chapter 18: Hooks and Lifecycle
- Chapter 19: Organizing a Large Test Suite
- Chapter 20: Design Patterns for Tests
- Chapter 21: When Tests Go Bad
- Chapter 22: Debugging Techniques
- Chapter 23: Test Maintenance
- Chapter 24: Performance Optimization
- Chapter 25: CI/CD Integration
- Chapter 26: Testing CMS Applications
- Chapter 27: Testing Single-Page Applications
- Chapter 28: Building a Complete Test Suite
- Chapter 29: BDD in the Age of AI
- Chapter 30: Best Practices and Pro Tips
- Chapter 31: The Webship-js AI Agent Ecosystem
- Chapter 32: Real-World Testing -- International and Enterprise Websites
- Chapter 33: The Complete Step Definition Reference with Examples
- Chapter 34: Advanced Selectors -- Named Locators, Spatial Relations, Viewports
- Chapter 35: Structured Prompt-Driven Development with Webship-js
- Chapter 36: Web-First Assertions
- Chapter 37: Iframe Testing
- Chapter 38: Clock Mocking and Time Travel
- Chapter 39: Network Mocking and Request Recording
- Chapter 40: File Downloads and Video Recording
- Chapter 41: XML and YAML Response Testing
- Chapter 42: Pointer Actions, Drag and Drop, Keyboard
- Chapter 43: Advanced Field Types
- Chapter 44: JavaScript Errors and Tester-Friendly Error Handling
- Chapter 45: CI/CD Provider Deep-Dive
- Chapter 46: Video Recording Deep-Dive
- Chapter 47: Lessons from a Large Distribution
- Chapter 48: Storage, Cookies, and Selectors -- Deep Dive
- Chapter 49: Reference Patterns Library
- Chapter 50: Patterns vs Anti-Patterns
- Chapter 51: Foundations -- Wisdom From the TDD and BDD Canon

Each chapter: its sections, where to read it, and the MCP resource.

## Dedication and Acknowledgments

- File: `chapters/acknowledgments.md`
- Online: https://webship.co/docs/books/automated-functional-testing-recipes/acknowledgments
- Raw: https://raw.githubusercontent.com/webship/automated-functional-testing-recipes/1.1.x/chapters/acknowledgments.md
- MCP resource: `webshipjs://books/automated-functional-testing-recipes/acknowledgments`
- Sections: Dedication; Acknowledgments

## Appendix A: Why Playwright Won -- The Journey from Nightwatch.js

- File: `chapters/appendix-a-nightwatch-vs-playwright.md`
- Online: https://webship.co/docs/books/automated-functional-testing-recipes
- Raw: https://raw.githubusercontent.com/webship/automated-functional-testing-recipes/1.1.x/chapters/appendix-a-nightwatch-vs-playwright.md
- MCP resource: `webshipjs://books/automated-functional-testing-recipes/appendix-a-nightwatch-vs-playwright`
- Sections: The Testing Tool Landscape; Nightwatch.js: What It Did Well; Where Nightwatch.js Hit the Wall; The Migration: webship-js 1.0 to 2.0; Side-by-Side: The Same Test, Two Engines; What About Cypress?; The Numbers; If You Are Migrating from Nightwatch.js; The Verdict

## Appendix B: webship-js Step Definition Quick Reference

- File: `chapters/appendix-b-quick-reference.md`
- Online: https://webship.co/docs/books/automated-functional-testing-recipes/appendix-b-quick-reference
- Raw: https://raw.githubusercontent.com/webship/automated-functional-testing-recipes/1.1.x/chapters/appendix-b-quick-reference.md
- MCP resource: `webshipjs://books/automated-functional-testing-recipes/appendix-b-quick-reference`
- Sections: Navigation; Waiting; Clicking; Forms; Assertions -- Visibility; Assertions -- Elements; Assertions -- URL and Title; Scrolling; Modal and Dialog; Screenshots; API Testing (api.steps.js); Environment Variables; Common Patterns; Web-First Assertions (with `within N seconds`); Iframes; Clock and Time Mocking; Network Mocking; Network Recording; File Downloads and Video; XML Response; YAML Response; Pointer Actions and Keyboard; Advanced Field Types; JavaScript Console Health; Cookies (Four-Way Matrix); Storage; Named Selectors; Spatial & Layout; CI/CD Providers Shipped

## About the Authors

- File: `chapters/appendix-c-about-author.md`
- Online: https://webship.co/docs/books/automated-functional-testing-recipes/appendix-c-about-author
- Raw: https://raw.githubusercontent.com/webship/automated-functional-testing-recipes/1.1.x/chapters/appendix-c-about-author.md
- MCP resource: `webshipjs://books/automated-functional-testing-recipes/appendix-c-about-author`
- Sections: Rajab Natshah; Tasneem Natshah; Shaimaa Natshah

## Appendix D: Further Reading

- File: `chapters/appendix-d-further-reading.md`
- Online: https://webship.co/docs/books/automated-functional-testing-recipes/appendix-d-further-reading
- Raw: https://raw.githubusercontent.com/webship/automated-functional-testing-recipes/1.1.x/chapters/appendix-d-further-reading.md
- MCP resource: `webshipjs://books/automated-functional-testing-recipes/appendix-d-further-reading`
- Sections: Foundational TDD; BDD and Specification by Example; Agile Testing and Process; Test Doubles and Mocking; Domain-Driven Design and Ubiquitous Language; Property-Based and Mutation Testing; Continuous Delivery and DevOps; Research Papers Worth Reading; Standards and Specifications; Official Tool Documentation; Webship.co Resources; Reading Plan; A Final Note

## Chapter 1: The World of BDD

- File: `chapters/ch01-the-world-of-bdd.md`
- Online: https://webship.co/docs/books/automated-functional-testing-recipes/chapter-01-the-world-of-bdd
- Raw: https://raw.githubusercontent.com/webship/automated-functional-testing-recipes/1.1.x/chapters/ch01-the-world-of-bdd.md
- MCP resource: `webshipjs://books/automated-functional-testing-recipes/ch01-the-world-of-bdd`
- Sections: 1.1 The Problem with Traditional Testing; 1.2 A Brief History: From TDD to BDD; 1.3 What Is Behaviour-Driven Development?; 1.4 BDD vs TDD: Features vs Components; 1.5 The Three Amigos Pattern; 1.6 Given-When-Then: The Universal Language; 1.7 Living Documentation; 1.8 The BDD Workflow Cycle; 1.9 Cucumber: The Right Tool; 1.10 The Skills Pyramid; Chapter Summary

## Chapter 2: Setting Up webship-js

- File: `chapters/ch02-setting-up-webship-js.md`
- Online: https://webship.co/docs/books/automated-functional-testing-recipes/chapter-02-setting-up-webship-js
- Raw: https://raw.githubusercontent.com/webship/automated-functional-testing-recipes/1.1.x/chapters/ch02-setting-up-webship-js.md
- MCP resource: `webshipjs://books/automated-functional-testing-recipes/ch02-setting-up-webship-js`
- Sections: 2.1 What Is webship-js?; 2.2 Prerequisites and Installation; 2.3 Project Structure; 2.4 Configuration Deep Dive; 2.5 Running Your First Test; 2.6 Multiple Configuration Profiles; Chapter Summary

## Chapter 3: Gherkin Deep Dive

- File: `chapters/ch03-gherkin-deep-dive.md`
- Online: https://webship.co/docs/books/automated-functional-testing-recipes/chapter-03-gherkin-deep-dive
- Raw: https://raw.githubusercontent.com/webship/automated-functional-testing-recipes/1.1.x/chapters/ch03-gherkin-deep-dive.md
- MCP resource: `webshipjs://books/automated-functional-testing-recipes/ch03-gherkin-deep-dive`
- Recipes 1 to 20
- Sections: 3.1 The Gherkin Language; 3.2 Features and Scenarios; 3.3 Background: Shared Setup; 3.4 Scenario Outline and Examples; 3.5 Data Tables; 3.6 Doc Strings; 3.7 Tags: Organizing and Filtering; 3.8 Comments and Descriptions; 3.9 Internationalization; 3.10 Imperative vs Declarative Style; 3.11 Advanced Gherkin Patterns; Chapter Summary

## Chapter 4: Your First Real Test Suite

- File: `chapters/ch04-first-real-test-suite.md`
- Online: https://webship.co/docs/books/automated-functional-testing-recipes/chapter-04-first-real-test-suite
- Raw: https://raw.githubusercontent.com/webship/automated-functional-testing-recipes/1.1.x/chapters/ch04-first-real-test-suite.md
- MCP resource: `webshipjs://books/automated-functional-testing-recipes/ch04-first-real-test-suite`
- Recipes 21 to 30
- Sections: 4.1 Choosing What to Test First; 4.2 Building a Login Test Suite; 4.3 Building a Registration Test Suite; 4.4 The Red-Green-Refactor Cycle in Practice; 4.5 Running and Interpreting Results; 4.6 Your First Test Suite Checklist; A Real-World Example: Blog Application Test Suite; Chapter Summary

## Chapter 5: Navigation Recipes

- File: `chapters/ch05-navigation-recipes.md`
- Online: https://webship.co/docs/books/automated-functional-testing-recipes/chapter-05-navigation-recipes
- Raw: https://raw.githubusercontent.com/webship/automated-functional-testing-recipes/1.1.x/chapters/ch05-navigation-recipes.md
- MCP resource: `webshipjs://books/automated-functional-testing-recipes/ch05-navigation-recipes`
- Recipes 31 to 44
- Sections: Recipe 31: Navigating to the Homepage; Recipe 32: Navigating to Specific Pages; Recipe 33: Navigating to Full URLs; Recipe 34: Browser Back and Forward; Recipe 35: Page Reload; Recipe 36: Verifying the Current URL; Recipe 37: Redirect Testing; Recipe 38: 404 and Error Page Testing; Recipe 39: Query Parameter Navigation; Recipe 40: Hash/Anchor Navigation; Recipe 41: Clicking Links; Recipe 42: Testing Breadcrumb Navigation; Recipe 43: Testing Pagination Navigation; Recipe 44: Testing Sidebar/Menu Navigation; Navigation Recipes Quick Reference; Chapter Summary

## Chapter 6: Form Testing Recipes

- File: `chapters/ch06-form-testing-recipes.md`
- Online: https://webship.co/docs/books/automated-functional-testing-recipes/chapter-06-form-testing-recipes
- Raw: https://raw.githubusercontent.com/webship/automated-functional-testing-recipes/1.1.x/chapters/ch06-form-testing-recipes.md
- MCP resource: `webshipjs://books/automated-functional-testing-recipes/ch06-form-testing-recipes`
- Recipes 45 to 66
- Sections: 6.1 Text Input Fields; 6.2 Select Dropdowns; 6.3 Checkboxes and Radio Buttons; 6.4 Rich Text Editors; 6.5 File Uploads; 6.6 Form Submission and Validation; 6.7 Complex Form Patterns; 6.8 Form Recipes Quick Reference; Chapter Summary

## Chapter 7: Waiting and Dynamic Content

- File: `chapters/ch07-waiting-dynamic-content.md`
- Online: https://webship.co/docs/books/automated-functional-testing-recipes/chapter-07-waiting-dynamic-content
- Raw: https://raw.githubusercontent.com/webship/automated-functional-testing-recipes/1.1.x/chapters/ch07-waiting-dynamic-content.md
- MCP resource: `webshipjs://books/automated-functional-testing-recipes/ch07-waiting-dynamic-content`
- Recipes 67 to 73
- Sections: The BBR Smart-Wait Philosophy; Understanding Asynchronous Web Applications; Recipe 67: Wait for AJAX; Recipe 68: Wait for Page Load; Recipe 69: Explicit Timed Waits; Recipe 70: Handling Race Conditions; Recipe 71: Testing Infinite Scroll; Recipe 72: Testing Loading Spinners; Recipe 73: Testing Auto-Refresh Content; The Anti-Pattern: Sleep-Driven Testing; Wait Strategy Decision Tree; Chapter Summary

## Chapter 8: Modal and Dialog Testing

- File: `chapters/ch08-modal-dialog-testing.md`
- Online: https://webship.co/docs/books/automated-functional-testing-recipes/chapter-08-modal-dialog-testing
- Raw: https://raw.githubusercontent.com/webship/automated-functional-testing-recipes/1.1.x/chapters/ch08-modal-dialog-testing.md
- MCP resource: `webshipjs://books/automated-functional-testing-recipes/ch08-modal-dialog-testing`
- Recipes 74 to 88
- Sections: Understanding Modal Architecture; Recipe 74: Testing Modal Open and Close; Recipe 75: Verifying Modal Content; Recipe 76: Clicking Buttons Inside Modals; Recipe 77: Modal Form Submission; Recipe 78: Testing Confirmation Dialogs; Recipe 79: Testing Modal with Specific Identifier; Recipe 80: Testing Native Browser Dialogs; Recipe 81: Testing Toast/Snackbar Notifications; Recipe 82: Testing Cookie Consent and Banner Modals; Recipe 83: Testing Drawer and Sidebar Panels; Recipe 84: Testing Nested Modals; Recipe 85: Testing Modal with Tab Navigation; Recipe 86: Testing Image Lightbox; Recipe 87: Testing Tooltips; Recipe 88: Testing Popovers; The Complete Modal Testing Pattern; Modal Testing Quick Reference; Chapter Summary

## Chapter 9: Table and List Testing

- File: `chapters/ch09-table-list-testing.md`
- Online: https://webship.co/docs/books/automated-functional-testing-recipes/chapter-09-table-list-testing
- Raw: https://raw.githubusercontent.com/webship/automated-functional-testing-recipes/1.1.x/chapters/ch09-table-list-testing.md
- MCP resource: `webshipjs://books/automated-functional-testing-recipes/ch09-table-list-testing`
- Recipes 89 to 102
- Sections: Understanding Table Structure; Recipe 89: Verifying Table Content; Recipe 90: Clicking Actions in Table Rows; Recipe 91: Testing Table with CRUD Operations; Recipe 92: Testing Sortable Tables; Recipe 93: Testing Filterable Tables; Recipe 94: Testing Table Pagination; Recipe 95: Testing Table Search; Recipe 96: Testing Bulk Actions; Recipe 97: Testing Expandable/Collapsible Rows; Recipe 98: Testing Empty State Tables; Recipe 99: Testing Inline Editing in Tables; Recipe 100: Testing Drag-and-Drop Reordering; Testing Lists (Non-Table Patterns); Recipe 101: Testing Card-Based Lists; Recipe 102: Testing Data Table with Scenario Outline; Table Testing Quick Reference; Chapter Summary

## Chapter 10: Authentication and Authorization Testing

- File: `chapters/ch10-authentication-authorization.md`
- Online: https://webship.co/docs/books/automated-functional-testing-recipes/chapter-10-authentication-authorization
- Raw: https://raw.githubusercontent.com/webship/automated-functional-testing-recipes/1.1.x/chapters/ch10-authentication-authorization.md
- MCP resource: `webshipjs://books/automated-functional-testing-recipes/ch10-authentication-authorization`
- Recipes 103 to 115
- Sections: Understanding Auth in Web Applications; Recipe 103: Testing Successful Login; Recipe 104: Testing Login Failures; Recipe 105: Using the "Logged In" Step; Recipe 106: Testing Logout; Recipe 107: Testing Password Reset Flow; Recipe 108: Testing Session Persistence; Recipe 109: Testing Role-Based Access Control; Recipe 110: Testing Unauthorized Access Redirect; Recipe 111: Testing "Remember Me" Functionality; Recipe 112: Testing OAuth/Social Login; Recipe 113: Testing Multi-User Workflows; Recipe 114: Testing User Profile Management; Recipe 115: Testing API Authentication; Authentication Testing Strategy; Chapter Summary

## Chapter 11: API Testing Recipes

- File: `chapters/ch11-api-testing-recipes.md`
- Online: https://webship.co/docs/books/automated-functional-testing-recipes/chapter-11-api-testing-recipes
- Raw: https://raw.githubusercontent.com/webship/automated-functional-testing-recipes/1.1.x/chapters/ch11-api-testing-recipes.md
- MCP resource: `webshipjs://books/automated-functional-testing-recipes/ch11-api-testing-recipes`
- Recipes 116 to 133
- Sections: Understanding REST API Testing; Recipe 116: Setting Up the API Base URL; Recipe 117: GET Requests; Recipe 118: POST Requests with JSON Body; Recipe 119: PUT Requests (Full Update); Recipe 120: PATCH Requests (Partial Update); Recipe 121: DELETE Requests; Recipe 122: Setting Request Headers; Recipe 123: Basic Authentication; Recipe 124: Bearer Token Authentication; Recipe 125: Form Data Requests; Recipe 126: Response Status Code Assertions; Recipe 127: Response Body Assertions; Recipe 128: Response Header Assertions; Recipe 129: Placeholder Substitution; Recipe 130: Complete CRUD API Test; Recipe 131: Testing Error Responses; Recipe 132: Testing API Pagination; Recipe 133: Debugging API Responses; API State Reset Between Scenarios; API Testing Quick Reference; Chapter Summary

## Chapter 12: Multi-Browser Testing

- File: `chapters/ch12-multi-browser-testing.md`
- Online: https://webship.co/docs/books/automated-functional-testing-recipes/chapter-12-multi-browser-testing
- Raw: https://raw.githubusercontent.com/webship/automated-functional-testing-recipes/1.1.x/chapters/ch12-multi-browser-testing.md
- MCP resource: `webshipjs://books/automated-functional-testing-recipes/ch12-multi-browser-testing`
- Recipes 134 to 142
- Sections: Understanding Browser Engines; How webship-js Handles Browser Selection; Recipe 134: Testing on Chromium (Default); Recipe 135: Testing on Firefox; Recipe 136: Testing on WebKit (Safari); Recipe 137: Running Tests Across All Browsers; Recipe 138: Headless vs Headed Mode; Recipe 139: Controlling Browser Speed; Recipe 140: Mobile Browser Emulation; Recipe 141: Browser-Specific Tags; Recipe 142: Installing Browser Binaries; CI/CD Multi-Browser Strategy; Browser Testing Quick Reference; Chapter Summary

## Chapter 13: Responsive and Mobile Testing

- File: `chapters/ch13-responsive-mobile-testing.md`
- Online: https://webship.co/docs/books/automated-functional-testing-recipes/chapter-13-responsive-mobile-testing
- Raw: https://raw.githubusercontent.com/webship/automated-functional-testing-recipes/1.1.x/chapters/ch13-responsive-mobile-testing.md
- MCP resource: `webshipjs://books/automated-functional-testing-recipes/ch13-responsive-mobile-testing`
- Recipes 143 to 147
- Sections: Understanding Responsive Breakpoints; Recipe 143: Testing at Different Viewport Sizes; Recipe 144: Testing Mobile Navigation (Hamburger Menu); Recipe 145: Testing Responsive Images; Recipe 146: Testing Media Query Breakpoints; Recipe 147: Testing Touch-Friendly Elements; Responsive Testing Quick Reference; Chapter Summary

## Chapter 14: Screenshot and Visual Testing

- File: `chapters/ch14-screenshot-visual-testing.md`
- Online: https://webship.co/docs/books/automated-functional-testing-recipes/chapter-14-screenshot-visual-testing
- Raw: https://raw.githubusercontent.com/webship/automated-functional-testing-recipes/1.1.x/chapters/ch14-screenshot-visual-testing.md
- MCP resource: `webshipjs://books/automated-functional-testing-recipes/ch14-screenshot-visual-testing`
- Recipes 148 to 153
- Sections: Understanding Visual Testing; Recipe 148: Capturing Screenshots on Test Failure; Recipe 149: Full-Page Screenshots; Recipe 150: Element-Specific Screenshots; Recipe 151: Organizing Screenshot Archives; Recipe 152: Visual Regression with Screenshot Comparison; Recipe 153: Attaching Screenshots to Reports; Screenshot Testing Quick Reference; Chapter Summary

## Chapter 15: Accessibility Testing

- File: `chapters/ch15-accessibility-testing.md`
- Online: https://webship.co/docs/books/automated-functional-testing-recipes/chapter-15-accessibility-testing
- Raw: https://raw.githubusercontent.com/webship/automated-functional-testing-recipes/1.1.x/chapters/ch15-accessibility-testing.md
- MCP resource: `webshipjs://books/automated-functional-testing-recipes/ch15-accessibility-testing`
- Recipes 154 to 158
- Sections: Understanding Web Accessibility; Recipe 154: Testing Keyboard Navigation; Recipe 155: Testing Focus Management; Recipe 156: Testing ARIA Labels and Roles; Recipe 157: Testing Color Contrast; Recipe 158: Testing Screen Reader Content; Accessibility Testing Checklist; Chapter Summary

## Chapter 16: The PlaywrightWorld Deep Dive

- File: `chapters/ch16-playwrightworld-deep-dive.md`
- Online: https://webship.co/docs/books/automated-functional-testing-recipes/chapter-16-playwrightworld-deep-dive
- Raw: https://raw.githubusercontent.com/webship/automated-functional-testing-recipes/1.1.x/chapters/ch16-playwrightworld-deep-dive.md
- MCP resource: `webshipjs://books/automated-functional-testing-recipes/ch16-playwrightworld-deep-dive`
- Recipes 159 to 161
- Sections: What Is the World Object?; PlaywrightWorld Internals; Helper Functions; Recipe 159: Adding Custom Properties to the World; Recipe 160: Extending PlaywrightWorld; Recipe 161: Multiple World Configurations; Chapter Summary

## Chapter 17: Writing Custom Step Definitions

- File: `chapters/ch17-custom-step-definitions.md`
- Online: https://webship.co/docs/books/automated-functional-testing-recipes/chapter-17-custom-step-definitions
- Raw: https://raw.githubusercontent.com/webship/automated-functional-testing-recipes/1.1.x/chapters/ch17-custom-step-definitions.md
- MCP resource: `webshipjs://books/automated-functional-testing-recipes/ch17-custom-step-definitions`
- Recipes 162 to 170
- Sections: Step Definition Anatomy; Cucumber Expressions vs Regular Expressions; Recipe 162: Your First Custom Given Step; Recipe 163: Your First Custom When Step; Recipe 164: Your First Custom Then Step; Recipe 165: Steps with String Parameters; Recipe 166: Steps with Integer Parameters; Recipe 167: Steps with Data Tables; Recipe 168: Steps with Doc Strings; Recipe 169: Domain-Specific Steps; Recipe 170: Flexible Step Patterns; Step Definition Organization; Chapter Summary

## Chapter 18: Hooks and Lifecycle

- File: `chapters/ch18-hooks-lifecycle.md`
- Online: https://webship.co/docs/books/automated-functional-testing-recipes/chapter-18-hooks-lifecycle
- Raw: https://raw.githubusercontent.com/webship/automated-functional-testing-recipes/1.1.x/chapters/ch18-hooks-lifecycle.md
- MCP resource: `webshipjs://books/automated-functional-testing-recipes/ch18-hooks-lifecycle`
- Recipes 171 to 177
- Sections: Hook Execution Order; Recipe 171: Before Hook -- Browser Setup; Recipe 172: After Hook -- Browser Cleanup; Recipe 173: Screenshot on Failure; Recipe 174: BeforeStep / AfterStep Hooks; Recipe 175: Tagged Hooks (Conditional Setup); Recipe 176: BeforeAll / AfterAll (Global Setup/Teardown); Recipe 177: Database Cleanup in After Hook; Hook Priority and Ordering; Chapter Summary

## Chapter 19: Organizing a Large Test Suite

- File: `chapters/ch19-organizing-large-test-suite.md`
- Online: https://webship.co/docs/books/automated-functional-testing-recipes/chapter-19-organizing-large-test-suite
- Raw: https://raw.githubusercontent.com/webship/automated-functional-testing-recipes/1.1.x/chapters/ch19-organizing-large-test-suite.md
- MCP resource: `webshipjs://books/automated-functional-testing-recipes/ch19-organizing-large-test-suite`
- Recipes 178 to 185
- Sections: File Organization Patterns; Tag Strategies; Scaling the Suite; Chapter Summary

## Chapter 20: Design Patterns for Tests

- File: `chapters/ch20-design-patterns-for-tests.md`
- Online: https://webship.co/docs/books/automated-functional-testing-recipes/chapter-20-design-patterns-for-tests
- Raw: https://raw.githubusercontent.com/webship/automated-functional-testing-recipes/1.1.x/chapters/ch20-design-patterns-for-tests.md
- MCP resource: `webshipjs://books/automated-functional-testing-recipes/ch20-design-patterns-for-tests`
- Recipes 186 to 191
- Sections: Pattern Decision Tree; Recipe 186: Helper Module Pattern; Recipe 187: Test Data Builder Pattern; Recipe 188: Factory Pattern for Test Data; Recipe 189: The Page Object Pattern (When to Use with webship-js); Recipe 190: The Fixture Antipattern (and What to Do Instead); Recipe 191: DAMP Over DRY in Tests; Chapter Summary

## Chapter 21: When Tests Go Bad

- File: `chapters/ch21-when-tests-go-bad.md`
- Online: https://webship.co/docs/books/automated-functional-testing-recipes/chapter-21-when-tests-go-bad
- Raw: https://raw.githubusercontent.com/webship/automated-functional-testing-recipes/1.1.x/chapters/ch21-when-tests-go-bad.md
- MCP resource: `webshipjs://books/automated-functional-testing-recipes/ch21-when-tests-go-bad`
- Recipes 192 to 203
- Sections: The Four Symptoms; Flickering Scenarios; Brittle Features; Slow Features; Bored Stakeholders; Chapter Summary

## Chapter 22: Debugging Techniques

- File: `chapters/ch22-debugging-techniques.md`
- Online: https://webship.co/docs/books/automated-functional-testing-recipes/chapter-22-debugging-techniques
- Raw: https://raw.githubusercontent.com/webship/automated-functional-testing-recipes/1.1.x/chapters/ch22-debugging-techniques.md
- MCP resource: `webshipjs://books/automated-functional-testing-recipes/ch22-debugging-techniques`
- Recipes 204 to 210
- Sections: Recipe 204: Reading Cucumber Error Output; Recipe 205: Using Dry-Run to Verify Step Matching; Recipe 206: Running Tests in Headed Mode; Recipe 207: Taking Screenshots Mid-Test; Recipe 208: Browser Console Log Capture; Recipe 209: Network Request Inspection; Recipe 210: Video Recording of Test Runs; Debugging Quick Reference; Chapter Summary

## Chapter 23: Test Maintenance

- File: `chapters/ch23-test-maintenance.md`
- Online: https://webship.co/docs/books/automated-functional-testing-recipes/chapter-23-test-maintenance
- Raw: https://raw.githubusercontent.com/webship/automated-functional-testing-recipes/1.1.x/chapters/ch23-test-maintenance.md
- MCP resource: `webshipjs://books/automated-functional-testing-recipes/ch23-test-maintenance`
- Recipes 211 to 215
- Sections: Recipe 211: Refactoring Steps When the UI Changes; Recipe 212: Updating Tests for New Features; Recipe 213: Removing Obsolete Tests; Recipe 214: Managing Test Data Over Time; Recipe 215: Code Review Checklist for Tests; Chapter Summary

## Chapter 24: Performance Optimization

- File: `chapters/ch24-performance-optimization.md`
- Online: https://webship.co/docs/books/automated-functional-testing-recipes/chapter-24-performance-optimization
- Raw: https://raw.githubusercontent.com/webship/automated-functional-testing-recipes/1.1.x/chapters/ch24-performance-optimization.md
- MCP resource: `webshipjs://books/automated-functional-testing-recipes/ch24-performance-optimization`
- Recipes 216 to 219
- Sections: Recipe 216: Measuring Test Suite Performance; Recipe 217: Optimizing Wait Times; Recipe 218: Moving Tests to the Right Level; Recipe 219: Parallel Execution Configuration; Performance Optimization Checklist; Chapter Summary

## Chapter 25: CI/CD Integration

- File: `chapters/ch25-cicd-integration.md`
- Online: https://webship.co/docs/books/automated-functional-testing-recipes/chapter-25-cicd-integration
- Raw: https://raw.githubusercontent.com/webship/automated-functional-testing-recipes/1.1.x/chapters/ch25-cicd-integration.md
- MCP resource: `webshipjs://books/automated-functional-testing-recipes/ch25-cicd-integration`
- Recipes 220 to 224
- Sections: CI/CD Pipeline with Testing Gates; Recipe 220: GitHub Actions Setup; Recipe 221: GitLab CI Setup; Recipe 222: Jenkins Pipeline Setup; Recipe 223: Test Reports in CI; Recipe 224: Deployment Gate Testing; Chapter Summary

## Chapter 26: Testing CMS Applications

- File: `chapters/ch26-testing-cms-applications.md`
- Online: https://webship.co/docs/books/automated-functional-testing-recipes/chapter-26-testing-cms-applications
- Raw: https://raw.githubusercontent.com/webship/automated-functional-testing-recipes/1.1.x/chapters/ch26-testing-cms-applications.md
- MCP resource: `webshipjs://books/automated-functional-testing-recipes/ch26-testing-cms-applications`
- Recipes 225 to 229
- Sections: Recipe 225: Testing Content Creation Workflow; Recipe 226: Testing Content Publishing; Recipe 227: Testing Media Library; Recipe 228: Testing CMS User Roles; Recipe 229: Testing Taxonomy and Categories; Real-World Pattern: Editorial Workflow Across Roles; Chapter Summary

## Chapter 27: Testing Single-Page Applications

- File: `chapters/ch27-testing-spa.md`
- Online: https://webship.co/docs/books/automated-functional-testing-recipes/chapter-27-testing-spa
- Raw: https://raw.githubusercontent.com/webship/automated-functional-testing-recipes/1.1.x/chapters/ch27-testing-spa.md
- MCP resource: `webshipjs://books/automated-functional-testing-recipes/ch27-testing-spa`
- Recipes 230 to 234
- Sections: SPA vs Traditional Page Load; Recipe 230: Testing SPA Navigation; Recipe 231: Handling Client-Side Routing; Recipe 232: Testing State Persistence; Recipe 233: Testing Lazy-Loaded Components; Recipe 234: Testing API-Driven Components; Testing Different SPA Frameworks; Chapter Summary

## Chapter 28: Building a Complete Test Suite

- File: `chapters/ch28-complete-test-suite.md`
- Online: https://webship.co/docs/books/automated-functional-testing-recipes/chapter-28-complete-test-suite
- Raw: https://raw.githubusercontent.com/webship/automated-functional-testing-recipes/1.1.x/chapters/ch28-complete-test-suite.md
- MCP resource: `webshipjs://books/automated-functional-testing-recipes/ch28-complete-test-suite`
- Sections: The Application: ShopDemo; Complete Project Structure; The Feature Files; The Configuration; Running the Suite; Chapter Summary

## Chapter 29: BDD in the Age of AI

- File: `chapters/ch29-bdd-age-of-ai.md`
- Online: https://webship.co/docs/books/automated-functional-testing-recipes/chapter-29-bdd-age-of-ai
- Raw: https://raw.githubusercontent.com/webship/automated-functional-testing-recipes/1.1.x/chapters/ch29-bdd-age-of-ai.md
- MCP resource: `webshipjs://books/automated-functional-testing-recipes/ch29-bdd-age-of-ai`
- Recipes 235 to 237
- Sections: The AI-Development Revolution; The Test-Drive-Develop Framework; Recipe 235: Using AI to Generate Feature Files; Recipe 236: Using AI to Generate Step Definitions; Recipe 237: AI-Assisted Test Maintenance; The Pitfalls of AI-Generated Tests; Structured Prompt-Driven Development (SPDD); The Future of Testing; Chapter Summary

## Chapter 30: Best Practices and Pro Tips

- File: `chapters/ch30-best-practices-pro-tips.md`
- Online: https://webship.co/docs/books/automated-functional-testing-recipes/chapter-30-best-practices-pro-tips
- Raw: https://raw.githubusercontent.com/webship/automated-functional-testing-recipes/1.1.x/chapters/ch30-best-practices-pro-tips.md
- MCP resource: `webshipjs://books/automated-functional-testing-recipes/ch30-best-practices-pro-tips`
- Recipes 238 to 245
- Sections: Writing Great Scenarios; Common Anti-Patterns; Anti-Pattern Decision Tree; Team Practices; The Golden Rules; Final Words

## Chapter 31: The Webship-js AI Agent Ecosystem

- File: `chapters/ch31-webship-js-ai-agent-ecosystem.md`
- Online: https://webship.co/docs/books/automated-functional-testing-recipes/chapter-31-webship-js-ai-agent-ecosystem
- Raw: https://raw.githubusercontent.com/webship/automated-functional-testing-recipes/1.1.x/chapters/ch31-webship-js-ai-agent-ecosystem.md
- MCP resource: `webshipjs://books/automated-functional-testing-recipes/ch31-webship-js-ai-agent-ecosystem`
- Recipes 246 to 263
- Sections: The Three Products; Understanding the Architecture; Part 1: The Webship-js AI Agent; Part 2: The Claude Plugin (MCP Server); Part 3: Skills (Slash Commands); Part 4: Choosing the Right Tool; Part 5: Building Your Own Testing Agent; Your Capabilities; Available Step Definitions; Critical Rules; Workflow; Application Knowledge; Custom Test Patterns; Available Steps; Application-Specific Steps; Part 6: Building Your Own MCP Plugin; Part 7: Building Your Own Skills; Arguments; Instructions; Chapter Summary

## Chapter 32: Real-World Testing -- International and Enterprise Websites

- File: `chapters/ch32-real-world-testing-international-sites.md`
- Online: https://webship.co/docs/books/automated-functional-testing-recipes/chapter-32-real-world-testing-international-sites
- Raw: https://raw.githubusercontent.com/webship/automated-functional-testing-recipes/1.1.x/chapters/ch32-real-world-testing-international-sites.md
- MCP resource: `webshipjs://books/automated-functional-testing-recipes/ch32-real-world-testing-international-sites`
- Recipes 264 to 279
- Sections: The Anatomy of an International Website; Testing Strategy: The Three-Tier Approach; Recipe 264: Testing the Homepage; Recipe 265: Testing Multilingual Support; Recipe 266: Testing Contact Forms on International Sites; Recipe 267: Testing Navigation Hierarchies; Recipe 268: Testing Publications and Document Downloads; Recipe 269: Testing News and Press Releases; Recipe 270: Testing Cookie Consent and Privacy; Recipe 271: Testing the Services and Products Section; Recipe 272: Testing Blog and Content Pages; Recipe 273: Testing Events and Calendar; Recipe 274: Testing Search Across the Entire Site; Recipe 275: Testing Careers and Job Listings; Recipe 276: Testing Data and Statistics Dashboards; Recipe 277: API Testing for International Sites; Recipe 278: Accessibility Audit for International Sites; Recipe 279: Testing Mobile Responsiveness; Complete Project Structure for an International Site; Running the Suite with Tags; The Testing Advantage for International Organizations; Chapter Summary

## Chapter 33: The Complete Step Definition Reference with Examples

- File: `chapters/ch33-complete-step-definition-reference.md`
- Online: https://webship.co/docs/books/automated-functional-testing-recipes/chapter-33-complete-step-definition-reference
- Raw: https://raw.githubusercontent.com/webship/automated-functional-testing-recipes/1.1.x/chapters/ch33-complete-step-definition-reference.md
- MCP resource: `webshipjs://books/automated-functional-testing-recipes/ch33-complete-step-definition-reference`
- Recipes 280 to 334
- Sections: Navigation Steps -- All Variants; Form Steps -- All Variants; Click Steps -- All Variants; Wait Steps -- All Variants; Scroll Steps -- All Variants; Assertion Steps -- All Variants; Modal Steps -- All Variants; API Steps -- Complete Reference; Dynamic Content Patterns; The Behat Migration: API Steps Origin; Screenshot Steps; Named Selector Steps; Chapter Summary

## Chapter 34: Advanced Selectors -- Named Locators, Spatial Relations, Viewports

- File: `chapters/ch34-advanced-selectors.md`
- Online: https://webship.co/docs/books/automated-functional-testing-recipes/chapter-34-advanced-selectors
- Raw: https://raw.githubusercontent.com/webship/automated-functional-testing-recipes/1.1.x/chapters/ch34-advanced-selectors.md
- MCP resource: `webshipjs://books/automated-functional-testing-recipes/ch34-advanced-selectors`
- Recipes 310 to 320
- Sections: The Named Selector System; Recipe 310: Registering a Named Selector Inline; Recipe 311: Defining Selectors in Bulk; Recipe 312: Loading Selectors from a JSON File; Recipe 313: Asserting Visibility with Named Selectors; Recipe 314: Spatial Relation Assertions; Recipe 315: Viewport Breakpoints by Name; Recipe 316: Clicking by Named Selector; Recipe 317: Focus and Text Selection; Recipe 318: Debugging the Selector Registry; Recipe 319: Layering Strategy for a Large Project; Recipe 320: Selectors with Responsive Tests; Putting It All Together; The Philosophy; Chapter Summary

## Chapter 35: Structured Prompt-Driven Development with Webship-js

- File: `chapters/ch35-spdd-webship.md`
- Online: https://webship.co/docs/books/automated-functional-testing-recipes/chapter-35-spdd-webship
- Raw: https://raw.githubusercontent.com/webship/automated-functional-testing-recipes/1.1.x/chapters/ch35-spdd-webship.md
- MCP resource: `webshipjs://books/automated-functional-testing-recipes/ch35-spdd-webship`
- Recipes 336 to 342
- Sections: What SPDD Actually Means; The REASONS Canvas; How Webship-js Maps to REASONS; Recipe 336: Writing a Structured Prompt as a Webship-js Feature; Recipe 337: The SPDD Loop with AI-Generated Code; Recipe 338: When Reality Diverges, Fix the Prompt First; Recipe 339: Three SPDD Skills Mapped to Webship-js; Recipe 340: SPDD-Style Prompt Templates for AI Agents; R - Requirements; E - Entities; A - Approach; S - Structure; O - Operations; N - Norms; S - Safeguards; Recipe 341: The webship-js Stage Map; When to Use SPDD with Webship-js; SPDD vs Spec-Driven Development; Recipe 342: SPDD-Driven CI Gate; The SPDD Mindset; Chapter Summary

## Chapter 36: Web-First Assertions

- File: `chapters/ch36-web-first-assertions.md`
- Online: https://webship.co/docs/books/automated-functional-testing-recipes/chapter-36-web-first-assertions
- Raw: https://raw.githubusercontent.com/webship/automated-functional-testing-recipes/1.1.x/chapters/ch36-web-first-assertions.md
- MCP resource: `webshipjs://books/automated-functional-testing-recipes/ch36-web-first-assertions`
- Recipes 343 to 354
- Sections: Why Web-First Assertions Matter; Recipe 343: Asserting Element Visibility With a Budget; Recipe 344: Asserting Element Is Hidden; Recipe 345: Asserting Element Is Attached; Recipe 346: Asserting Focused Element; Recipe 347: Asserting Enabled / Disabled; Recipe 348: Asserting Editable; Recipe 349: Text-Containment Assertion With Budget; Recipe 350: Exact Text Assertion; Recipe 351: Value Assertion on Inputs; Recipe 352: Class Assertion With Budget; Recipe 353: Attribute Assertion; Recipe 354: Element Count Assertion; Tip Round-up

## Chapter 37: Iframe Testing

- File: `chapters/ch37-iframe-testing.md`
- Online: https://webship.co/docs/books/automated-functional-testing-recipes/chapter-37-iframe-testing
- Raw: https://raw.githubusercontent.com/webship/automated-functional-testing-recipes/1.1.x/chapters/ch37-iframe-testing.md
- MCP resource: `webshipjs://books/automated-functional-testing-recipes/ch37-iframe-testing`
- Recipes 355 to 364
- Sections: How Frame Switching Works; Recipe 355: Switching to an Iframe by Name; Recipe 356: Switching to an Iframe by Title; Recipe 357: Switching by Locator; Recipe 358: Clicking a Button Inside an Iframe; Recipe 359: Asserting Text Inside an Iframe; Recipe 360: Filling a Field Inside an Iframe by Attribute; Recipe 361: Clicking by Attribute Inside an Iframe; Recipe 362: Negative Iframe Text Assertion; Recipe 363: Nested Iframes; Recipe 364: Returning to the Root Document; Iframe Cheat Sheet

## Chapter 38: Clock Mocking and Time Travel

- File: `chapters/ch38-clock-mocking.md`
- Online: https://webship.co/docs/books/automated-functional-testing-recipes/chapter-38-clock-mocking
- Raw: https://raw.githubusercontent.com/webship/automated-functional-testing-recipes/1.1.x/chapters/ch38-clock-mocking.md
- MCP resource: `webshipjs://books/automated-functional-testing-recipes/ch38-clock-mocking`
- Recipes 365 to 374
- Sections: How Clock Mocking Works; Recipe 365: Freezing System Time at a Known Instant; Recipe 366: Advancing the Clock by Milliseconds; Recipe 367: Advancing by Seconds; Recipe 368: Advancing by Minutes; Recipe 369: Pausing the Clock; Recipe 370: Resuming the Clock; Recipe 371: Settling Pending Timers; Recipe 372: Testing a Daily Cron Boundary; Recipe 373: Testing a Trial Expiry Banner; Recipe 374: Avoiding Real Sleeps in Date Tests; Common Clock Patterns

## Chapter 39: Network Mocking and Request Recording

- File: `chapters/ch39-network-mocking.md`
- Online: https://webship.co/docs/books/automated-functional-testing-recipes/chapter-39-network-mocking
- Raw: https://raw.githubusercontent.com/webship/automated-functional-testing-recipes/1.1.x/chapters/ch39-network-mocking.md
- MCP resource: `webshipjs://books/automated-functional-testing-recipes/ch39-network-mocking`
- Recipes 375 to 386
- Sections: When to Mock and When Not To; Recipe 375: Returning a Mock Status Code; Recipe 376: Returning a Mock Status With Body; Recipe 377: Returning a Mock JSON Body; Recipe 378: Blocking a URL Entirely; Recipe 379: Delaying a URL; Recipe 380: Asserting a Request Was Made; Recipe 381: Asserting Any-Method Request; Recipe 382: Asserting No Request Was Made; Recipe 383: Mocking Search Results; Recipe 384: Combining Block + Mock for Robust Tests; Recipe 385: Simulating Offline Mode; Recipe 386: Asserting Request Method Counts; When Network Mocking Is the Wrong Tool

## Chapter 40: File Downloads and Video Recording

- File: `chapters/ch40-downloads-video.md`
- Online: https://webship.co/docs/books/automated-functional-testing-recipes/chapter-40-downloads-video
- Raw: https://raw.githubusercontent.com/webship/automated-functional-testing-recipes/1.1.x/chapters/ch40-downloads-video.md
- MCP resource: `webshipjs://books/automated-functional-testing-recipes/ch40-downloads-video`
- Recipes 387 to 396
- Sections: How Downloads Work in Webship-js; Recipe 387: Downloading a File from a Link; Recipe 388: Downloading by Partial File Name; Recipe 389: Downloading Directly from a URL; Recipe 390: Asserting Downloaded File Contents; Recipe 391: Asserting ZIP Archive Contents; Recipe 392: ZIP Contents by Partial Name; Recipe 393: Negative ZIP Assertion; Recipe 394: Recording Video of a Test Run; Recipe 395: Saving Video With a Custom Name; Recipe 396: Printing the Video Path; Practical Tips

## Chapter 41: XML and YAML Response Testing

- File: `chapters/ch41-xml-yaml-testing.md`
- Online: https://webship.co/docs/books/automated-functional-testing-recipes/chapter-41-xml-yaml-testing
- Raw: https://raw.githubusercontent.com/webship/automated-functional-testing-recipes/1.1.x/chapters/ch41-xml-yaml-testing.md
- MCP resource: `webshipjs://books/automated-functional-testing-recipes/ch41-xml-yaml-testing`
- Recipes 397 to 408
- Sections: XML and YAML, Side by Side; Recipe 397: Asserting an XML Element Exists; Recipe 398: Asserting XML Element Value; Recipe 399: Asserting XML Attribute Value; Recipe 400: Asserting XML Element Count; Recipe 401: Asserting XML Namespace Use; Recipe 402: Asserting a YAML Element Exists; Recipe 403: Asserting YAML Element Value; Recipe 404: Asserting YAML Value Type; Recipe 405: Asserting YAML Numeric Range; Recipe 406: Asserting YAML Array Contents; Recipe 407: Asserting YAML Has Exactly the Expected Keys; Recipe 408: Asserting YAML Document Count and No Duplicates; Bonus: JSON Schema for YAML; When to Use XML/YAML Testing

## Chapter 42: Pointer Actions, Drag and Drop, Keyboard

- File: `chapters/ch42-pointer-actions.md`
- Online: https://webship.co/docs/books/automated-functional-testing-recipes/chapter-42-pointer-actions
- Raw: https://raw.githubusercontent.com/webship/automated-functional-testing-recipes/1.1.x/chapters/ch42-pointer-actions.md
- MCP resource: `webshipjs://books/automated-functional-testing-recipes/ch42-pointer-actions`
- Recipes 409 to 418
- Sections: Pointer Actions Map; Recipe 409: Double-Click to Edit Inline; Recipe 410: Right-Click for Context Menu; Recipe 411: Middle-Click to Open in New Tab; Recipe 412: Hover to Reveal Tooltip; Recipe 413: Tap Gesture on Mobile; Recipe 414: Drag and Drop Between Lists; Recipe 415: Click With a Modifier Key; Recipe 416: Pressing a Single Key; Recipe 417: Pressing a Key Combination; Recipe 418: Pressing Keys on a Specific Element; Drag and Drop, the Robust Way; Common Gotchas

## Chapter 43: Advanced Field Types

- File: `chapters/ch43-advanced-field-types.md`
- Online: https://webship.co/docs/books/automated-functional-testing-recipes/chapter-43-advanced-field-types
- Raw: https://raw.githubusercontent.com/webship/automated-functional-testing-recipes/1.1.x/chapters/ch43-advanced-field-types.md
- MCP resource: `webshipjs://books/automated-functional-testing-recipes/ch43-advanced-field-types`
- Recipes 419 to 428
- Sections: Field-Type Overview; Recipe 419: Filling a Color Picker; Recipe 420: Filling a Single Datetime Field; Recipe 421: Filling Only the Date Part; Recipe 422: Datetime Ranges; Recipe 423: Multi-Value Chip Fields; Recipe 424: Filling a WYSIWYG Editor; Recipe 425: Selecting Text Inside a Field; Recipe 426: Selecting a Character Range; Recipe 427: Selecting All Text; Recipe 428: Field State Assertions; Field-Type Pitfalls

## Chapter 44: JavaScript Errors and Tester-Friendly Error Handling

- File: `chapters/ch44-javascript-and-friendly-errors.md`
- Online: https://webship.co/docs/books/automated-functional-testing-recipes/chapter-44-javascript-and-friendly-errors
- Raw: https://raw.githubusercontent.com/webship/automated-functional-testing-recipes/1.1.x/chapters/ch44-javascript-and-friendly-errors.md
- MCP resource: `webshipjs://books/automated-functional-testing-recipes/ch44-javascript-and-friendly-errors`
- Recipes 429 to 450
- Sections: Why Console Health Matters; Recipe 429: Asserting No JavaScript Errors; Recipe 430: Asserting No JavaScript Warnings; Recipe 431: Matching Errors Against a Pattern; Recipe 432: Printing Errors for Debugging; Recipe 433: Combining Console Checks With Web-First Matchers; The Friendly Error System; Recipe 434: Friendly Error in Action; Recipe 435: Humanizing Selector Errors; Recipe 436: Per-Scenario Hooks for JavaScript Mode; Recipe 437: Filtering Stdout in Reports; Recipe 438: Capturing the First Error; Recipe 439: Asserting Specific Errors Are Allowed; Recipe 440: Asserting Console Cleanliness for the Whole Suite; Recipe 441: Asserting Page Errors on Navigation; Recipe 442: Catching Synchronous Validation Errors; Recipe 443: Differentiating Errors and Warnings; Recipe 444: Watching for Specific Error Types; Recipe 445: Asserting Warning Count; Recipe 446: Tracing Errors With Source Location; Recipe 447: Asserting Only the First Page Error; Recipe 448: Hook-Level Console Recording; Recipe 449: Resetting Errors Mid-Scenario; Recipe 450: The Standard Health Block

## Chapter 45: CI/CD Provider Deep-Dive

- File: `chapters/ch45-cicd-providers.md`
- Online: https://webship.co/docs/books/automated-functional-testing-recipes/chapter-45-cicd-providers
- Raw: https://raw.githubusercontent.com/webship/automated-functional-testing-recipes/1.1.x/chapters/ch45-cicd-providers.md
- MCP resource: `webshipjs://books/automated-functional-testing-recipes/ch45-cicd-providers`
- Recipes 451 to 470
- Sections: The Same Pattern, Everywhere; Recipe 451: GitHub Actions; Recipe 452: GitLab CI; Recipe 453: Bitbucket Pipelines; Recipe 454: CircleCI; Recipe 455: Travis CI; Recipe 456: Jenkins; Recipe 457: Azure Pipelines; Recipe 458: AWS CodeBuild; Recipe 459: Google Cloud Build; Recipe 460: TeamCity; Recipe 461: Semaphore; Recipe 462: Drone CI; Recipe 463: Woodpecker CI; Recipe 464: Forgejo Actions; Recipe 465: Harness CI; Recipe 466: Bamboo Data Center; Recipe 467: Codefresh; Recipe 468: Octopus Deploy (CD-Only); Recipe 469: Codeship (Retired); Recipe 470: Choosing a Provider; CI/CD Gotchas Common to All Providers; A Note on Reports

## Chapter 46: Video Recording Deep-Dive

- File: `chapters/ch46-video-recording.md`
- Online: https://webship.co/docs/books/automated-functional-testing-recipes/chapter-46-video-recording
- Raw: https://raw.githubusercontent.com/webship/automated-functional-testing-recipes/1.1.x/chapters/ch46-video-recording.md
- MCP resource: `webshipjs://books/automated-functional-testing-recipes/ch46-video-recording`
- Recipes 511 to 525
- Sections: How Playwright Records Video; Recipe 511: Recording an Entire Scenario; Recipe 512: Recording With a Custom Name; Recipe 513: Recording Only on Failure; Recipe 514: Recording Only With a Tag; Recipe 515: Custom Video Size; Recipe 516: Recording at the Viewport Size; Recipe 517: Saving Videos to a Custom Directory; Recipe 518: Per-Scenario Video Path; Recipe 519: Printing the Video Path; Recipe 520: Combining Video With Screenshots; Recipe 521: Recording in Headless and Headed Modes; Recipe 522: Slowing Down for the Camera; Recipe 523: Storing Videos to S3 or GCS; Recipe 524: Cleaning Up Old Videos; Recipe 525: Auto-Embedding Videos in the HTML Report; Performance and Sizing; When to Record and When Not To

## Chapter 47: Lessons from a Large Distribution

- File: `chapters/ch47-lessons-from-a-large-distribution.md`
- Online: https://webship.co/docs/books/automated-functional-testing-recipes/chapter-47-lessons-from-a-large-distribution
- Raw: https://raw.githubusercontent.com/webship/automated-functional-testing-recipes/1.1.x/chapters/ch47-lessons-from-a-large-distribution.md
- MCP resource: `webshipjs://books/automated-functional-testing-recipes/ch47-lessons-from-a-large-distribution`
- Recipes 526 to 560
- Sections: How the Distribution Test Suite Is Organised; Recipe 526: Smoke First, Then Depth; Recipe 527: Environment-Aware Tags; Recipe 528: The "Logged In As" Custom Step; Recipe 529: Test User Fixtures; Recipe 530: Multi-Step Scenarios That Mirror Real Workflows; Recipe 531: The Background Block; Recipe 532: Tag-Driven Test Selection; Recipe 533: The Three-File Setup; Recipe 534: The Site-Status Sentinel; Recipe 535: The "It Doesn't Crash" Scenario; Recipe 536: The Permission Matrix; Recipe 537: The Audit Trail Test; Recipe 538: The JSON-API Contract Test; Recipe 539: The Tour Test; Recipe 540: The Persistent-Login Test; Recipe 541: The Password-Reset Flow; Recipe 542: The Content-Editor Workflow; Recipe 543: The Image-Upload Workflow; Recipe 544: The "Masquerade" Pattern; Recipe 545: The Cache-Invalidation Test; Recipe 546: The Cross-Browser Smoke; Recipe 547: The Update-Path Test; Recipe 548: The Performance-Regression Sentinel; Recipe 549: The "No Broken Images" Sweep; Recipe 550: The Pre-Release Suite; Recipe 551: The "Tests Run In Parallel" Lesson; Recipe 552: The "One Scenario, One Idea" Rule; Recipe 553: The DAMP Principle for Tests; Recipe 554: Test Data as Code; Recipe 555: The Lessons-Learned Convention; Recipe 556: The Webship-js Origin Story; Recipe 557: The Drupal-First, Framework-Agnostic Path; Recipe 558: Our Own Stack as Reference Implementation; Recipe 559: What We Got Wrong (And Then Fixed); Recipe 560: The Long Game

## Chapter 48: Storage, Cookies, and Selectors -- Deep Dive

- File: `chapters/ch48-storage-cookies-selectors.md`
- Online: https://webship.co/docs/books/automated-functional-testing-recipes/chapter-48-storage-cookies-selectors
- Raw: https://raw.githubusercontent.com/webship/automated-functional-testing-recipes/1.1.x/chapters/ch48-storage-cookies-selectors.md
- MCP resource: `webshipjs://books/automated-functional-testing-recipes/ch48-storage-cookies-selectors`
- Recipes 566 to 600
- Sections: Cookie Family Overview; Recipe 566: Setting a Cookie; Recipe 567: Removing a Cookie; Recipe 568: Clearing All Cookies; Recipe 569: Asserting Cookie Exists by Exact Name; Recipe 570: Asserting Cookie by Partial Name; Recipe 571: Asserting Cookie Value; Recipe 572: Asserting Cookie Value by Substring; Recipe 573: The Four-Way Cookie Matrix; Recipe 574: LocalStorage Setting and Removal; Recipe 575: Clearing All LocalStorage; Recipe 576: Session Storage Set and Remove; Recipe 577: Storage Hook Pattern; Recipe 578: Defining a Single Named Selector Inline; Recipe 579: Defining Multiple Selectors in Bulk; Recipe 580: Loading Selectors From a JSON File; Recipe 581: Adding Selectors From a File Mid-Scenario; Recipe 582: Defining XPath Selectors; Recipe 583: Printing the Active Selector Registry; Recipe 584: CSS Property Assertions; Recipe 585: Negated CSS Property Assertions; Recipe 586: Spatial Relations Between Elements; Recipe 587: Element Ordering; Recipe 588: Top-Offset Asserts; Recipe 589: Setting Custom Breakpoints; Recipe 590: Multi-Viewport Smoke Sweep; Recipe 591: Cookie + Storage Hybrid Hook; Recipe 592: Selector Inheritance via worldParameters; Recipe 593: Cookie-Driven Feature-Flag Test; Recipe 594: Storage-Driven Multi-Step Wizard Test; Recipe 595: Asserting Cookie Path/Domain; Recipe 596: IndexedDB Cleanup (Custom); Recipe 597: Service Worker Reset; Recipe 598: Network Cache Bypass; Recipe 599: Hybrid Cookie + Selectors Pattern; Recipe 600: The State-Setup Hook Pattern

## Chapter 49: Reference Patterns Library

- File: `chapters/ch49-reference-patterns.md`
- Online: https://webship.co/docs/books/automated-functional-testing-recipes/chapter-49-reference-patterns
- Raw: https://raw.githubusercontent.com/webship/automated-functional-testing-recipes/1.1.x/chapters/ch49-reference-patterns.md
- MCP resource: `webshipjs://books/automated-functional-testing-recipes/ch49-reference-patterns`
- Recipes 601 to 675
- Sections: Bootstrapping Patterns; Authentication Patterns; Layout and Visual Patterns; Network and Performance Patterns; API Contract Patterns; Form Patterns; Search Patterns; Navigation Patterns; Internationalization Patterns; Accessibility Patterns; Robustness Patterns; Test-Suite Hygiene Patterns; CI Patterns; Local Development Patterns; Patterns That Span Stacks; Closing Patterns

## Chapter 50: Patterns vs Anti-Patterns

- File: `chapters/ch50-patterns-vs-antipatterns.md`
- Online: https://webship.co/docs/books/automated-functional-testing-recipes/chapter-50-patterns-vs-antipatterns
- Raw: https://raw.githubusercontent.com/webship/automated-functional-testing-recipes/1.1.x/chapters/ch50-patterns-vs-antipatterns.md
- MCP resource: `webshipjs://books/automated-functional-testing-recipes/ch50-patterns-vs-antipatterns`
- Recipes 676 to 700
- Sections: Patterns and Anti-Patterns Are Both Important; The Webshipco Case Study; Recipe 676: When a Built-In Step Wins; Recipe 677: When a Custom Step Wins; Recipe 678: The "Working Header" Pattern; Recipe 679: The "Working Footer" Pattern; Recipe 680: The "Brand Page" Pattern; Recipe 681: The Anti-Pattern -- Hiding Business Logic in a Step; Recipe 682: The Anti-Pattern -- Premature Extraction; Recipe 683: The Anti-Pattern -- Over-Specific Regex; Recipe 684: The Anti-Pattern -- Stateful Custom Steps That Leak; Recipe 685: The Anti-Pattern -- Inline Conditional Logic; Recipe 686: The Smart-Decision Flowchart; Recipe 687: Naming Custom Steps Well; Recipe 688: One Step File Per Domain Concern; Recipe 689: The Three-Line Test for Extraction; Recipe 690: When to Walk Back a Custom Step; Recipe 691: The Anti-Pattern -- Replacing Built-Ins Out of Habit; Recipe 692: The Anti-Pattern -- Too Much State in the World; Recipe 693: The Pattern -- Step Composition; Recipe 694: The Pattern -- Selectors Live in custom.js, Texts Live in Fixtures; Recipe 695: The Pattern -- Reuse the Built-In Smart-Wait; Recipe 696: The Pattern -- Custom Step + Built-In Assertion; Recipe 697: The Pattern -- Negate via Built-Ins, Not Custom; Recipe 698: The Pattern -- Custom Step With a Data Table; Recipe 699: The Anti-Pattern -- Custom Steps That Do Browser Things Already Solved; Recipe 700: The Long View on Custom Steps; Closing Patterns

## Chapter 51: Foundations -- Wisdom From the TDD and BDD Canon

- File: `chapters/ch51-tdd-bdd-canon.md`
- Online: https://webship.co/docs/books/automated-functional-testing-recipes/chapter-51-tdd-bdd-canon
- Raw: https://raw.githubusercontent.com/webship/automated-functional-testing-recipes/1.1.x/chapters/ch51-tdd-bdd-canon.md
- MCP resource: `webshipjs://books/automated-functional-testing-recipes/ch51-tdd-bdd-canon`
- Recipes 701 to 750
- Sections: The Five Strands of the Canon; Recipe 701: Red, Green, Refactor (Beck, 2002); Recipe 702: Triangulation (Beck); Recipe 703: BDD as Translation (North, 2006); Recipe 704: The Ubiquitous Language (Evans, 2003; North, 2006); Recipe 705: Three Amigos (Adzic, 2011); Recipe 706: Living Documentation (Adzic); Recipe 707: The Imperative-Declarative Test (North; Cucumber Book); Recipe 708: The Cucumber Lineage (Hellesøy; Wynne); Recipe 709: Walking Skeleton (Freeman & Pryce, 2009); Recipe 710: Outside-In vs Inside-Out (GOOS); Recipe 711: Test Doubles -- Dummy, Fake, Stub, Spy, Mock (Meszaros; Fowler); Recipe 712: Mockists vs Classicists (Fowler); Recipe 713: The Test Pyramid (Cohn, 2009); Recipe 714: The Testing Trophy (Dodds, 2018); Recipe 715: The Honeycomb (Schaffer, 2018); Recipe 716: Test as Specification (Beck; Adzic); Recipe 717: Refactor Tests Too (Beck); Recipe 718: Tell, Don't Ask (in Tests) (Hunt & Thomas); Recipe 719: The Saff Squeeze (Beck; Saff); Recipe 720: The Single Responsibility Test (Beck; SOLID); Recipe 721: Property-Based Testing (Hughes; Hypothesis); Recipe 722: Mutation Testing (Osherove); Recipe 723: Tests as a Conversation (Adzic; Liz Keogh); Recipe 724: Examples as Tests, Tests as Documentation (Adzic); Recipe 725: The Walking-Backwards Mistake (Adzic); Recipe 726: The Coverage Trap (Beck); Recipe 727: Tests as a Safety Net (Beck); Recipe 728: Don't Test the Framework (Fowler; Kent Beck); Recipe 729: The Right Failure Message (Beck); Recipe 730: One Failure, One Diagnosis (Beck); Recipe 731: The First Test Hardest (Beck); Recipe 732: Tests Are an Honest Record (Beck); Recipe 733: Refactoring Without Tests Is Editing (Feathers; Fowler); Recipe 734: The Test Coverage / Behaviour Coverage Distinction (Adzic); Recipe 735: BDD is About Communication (North; Adzic; Keogh); Recipe 736: Don't Skip the Refactor (Beck); Recipe 737: Test Names as Sentences (Beck); Recipe 738: Beyond Green and Red -- The Pending Test (North; Cucumber Book); Recipe 739: The Definition of Done (Adzic; Crispin & Gregory); Recipe 740: Acceptance Tests Are Slow on Purpose (Cohn; Fowler); Recipe 741: Failure as Feedback (Beck); Recipe 742: The Test Suite as Product (Adzic); Recipe 743: Tests as Designer (Beck); Recipe 744: The Discipline of Small Steps (Beck); Recipe 745: The Two Heuristics for Test Names (Beck; Fowler); Recipe 746: The Edge Case Hunt (Cucumber Book); Recipe 747: The Definition of Ready (Crispin & Gregory); Recipe 748: The Production Test (Crispin & Gregory); Recipe 749: Test Heuristics (James Bach; Lisa Crispin); Recipe 750: The Long Discipline (Beck; Adzic; Wynne); Closing Thoughts From the Canon
