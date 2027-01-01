# Recipes

> Source: github.com/webship/automated-functional-testing-recipes branch 1.1.x (f57755b8f7cf), all rights reserved: titles and links only. Generated 2027-01-01 by scripts/refresh-knowledge.sh.

## Contents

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
- Chapter 29: BDD in the Age of AI
- Chapter 30: Best Practices and Pro Tips
- Chapter 31: The Webship-js AI Agent Ecosystem
- Chapter 32: Real-World Testing -- International and Enterprise Websites
- Chapter 33: The Complete Step Definition Reference with Examples
- Chapter 34: Advanced Selectors -- Named Locators, Spatial Relations, Viewports
- Chapter 33: The Complete Step Definition Reference with Examples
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

Every recipe by number, with its chapter file. Read the chapter to get the recipe.

## Chapter 3: Gherkin Deep Dive

File: `ch03-gherkin-deep-dive`

- Recipe 1: Writing a Complete Feature
- Recipe 2: The User Story Format
- Recipe 3: Multiple Scenarios -- The Happy Path and Beyond
- Recipe 4: Using Background for Common Steps
- Recipe 5: When Background Gets Too Long
- Recipe 6: Data-Driven Tests with Scenario Outline
- Recipe 7: Multiple Examples Tables
- Recipe 8: Complex Data Combinations
- Recipe 9: Passing Tabular Data to Steps
- Recipe 10: Key-Value Data Tables
- Recipe 11: Multi-Column Data Tables for Verification
- Recipe 12: Multiline Text with Doc Strings
- Recipe 13: JSON Payloads in Doc Strings
- Recipe 14: Tag Strategies for Large Projects
- Recipe 15: Boolean Tag Expressions
- Recipe 16: Environment Tags
- Recipe 17: Documenting Features Effectively
- Recipe 18: Writing Gherkin in Other Languages
- Recipe 19: Converting Imperative to Declarative
- Recipe 20: When Imperative Is Appropriate

## Chapter 4: Your First Real Test Suite

File: `ch04-first-real-test-suite`

- Recipe 21: Testing Successful Login
- Recipe 22: Testing Failed Login Attempts
- Recipe 23: Testing Password Reset Flow
- Recipe 24: Testing Session Persistence
- Recipe 25: Testing Complete Registration
- Recipe 26: Testing Field Validation with Scenario Outline
- Recipe 27: Testing Duplicate Email Prevention
- Recipe 28: Understanding Cucumber Output States
- Recipe 29: Using Different Reporters
- Recipe 30: Generating HTML Reports

## Chapter 5: Navigation Recipes

File: `ch05-navigation-recipes`

- Recipe 31: Navigating to the Homepage
- Recipe 32: Navigating to Specific Pages
- Recipe 33: Navigating to Full URLs
- Recipe 34: Browser Back and Forward
- Recipe 35: Page Reload
- Recipe 36: Verifying the Current URL
- Recipe 37: Redirect Testing
- Recipe 38: 404 and Error Page Testing
- Recipe 39: Query Parameter Navigation
- Recipe 40: Hash/Anchor Navigation
- Recipe 41: Clicking Links
- Recipe 42: Testing Breadcrumb Navigation
- Recipe 43: Testing Pagination Navigation
- Recipe 44: Testing Sidebar/Menu Navigation

## Chapter 6: Form Testing Recipes

File: `ch06-form-testing-recipes`

- Recipe 45: Filling Text Fields
- Recipe 46: Verifying Input Values
- Recipe 47: Testing Placeholder Text
- Recipe 48: Testing Character Limits
- Recipe 49: Selecting Options by Text
- Recipe 50: Testing Dynamic/AJAX Dropdowns
- Recipe 51: Checking and Unchecking Checkboxes
- Recipe 52: Verifying Checkbox State
- Recipe 53: Selecting Radio Buttons
- Recipe 54: Verifying Radio Button State
- Recipe 55: Filling CKEditor / Rich Text Fields
- Recipe 56: Mixing Rich Text with Regular Fields
- Recipe 57: Single File Upload
- Recipe 58: Testing Upload Validation
- Recipe 59: Submit and Verify Success
- Recipe 60: Testing Required Field Validation
- Recipe 61: Testing Email Validation
- Recipe 62: Testing Custom Validation Messages
- Recipe 63: Multi-Step Wizard Forms
- Recipe 64: Testing Wizard Back Navigation
- Recipe 65: Conditional Form Fields
- Recipe 66: Auto-Complete/Suggestion Fields

## Chapter 7: Waiting and Dynamic Content

File: `ch07-waiting-dynamic-content`

- Recipe 67: Wait for AJAX
- Recipe 68: Wait for Page Load
- Recipe 69: Explicit Timed Waits
- Recipe 70: Handling Race Conditions
- Recipe 71: Testing Infinite Scroll
- Recipe 72: Testing Loading Spinners
- Recipe 73: Testing Auto-Refresh Content

## Chapter 8: Modal and Dialog Testing

File: `ch08-modal-dialog-testing`

- Recipe 74: Testing Modal Open and Close
- Recipe 75: Verifying Modal Content
- Recipe 76: Clicking Buttons Inside Modals
- Recipe 77: Modal Form Submission
- Recipe 78: Testing Confirmation Dialogs
- Recipe 79: Testing Modal with Specific Identifier
- Recipe 80: Testing Native Browser Dialogs
- Recipe 81: Testing Toast/Snackbar Notifications
- Recipe 82: Testing Cookie Consent and Banner Modals
- Recipe 83: Testing Drawer and Sidebar Panels
- Recipe 84: Testing Nested Modals
- Recipe 85: Testing Modal with Tab Navigation
- Recipe 86: Testing Image Lightbox
- Recipe 87: Testing Tooltips
- Recipe 88: Testing Popovers

## Chapter 9: Table and List Testing

File: `ch09-table-list-testing`

- Recipe 89: Verifying Table Content
- Recipe 90: Clicking Actions in Table Rows
- Recipe 91: Testing Table with CRUD Operations
- Recipe 92: Testing Sortable Tables
- Recipe 93: Testing Filterable Tables
- Recipe 94: Testing Table Pagination
- Recipe 95: Testing Table Search
- Recipe 96: Testing Bulk Actions
- Recipe 97: Testing Expandable/Collapsible Rows
- Recipe 98: Testing Empty State Tables
- Recipe 99: Testing Inline Editing in Tables
- Recipe 100: Testing Drag-and-Drop Reordering
- Recipe 101: Testing Card-Based Lists
- Recipe 102: Testing Data Table with Scenario Outline

## Chapter 10: Authentication and Authorization Testing

File: `ch10-authentication-authorization`

- Recipe 103: Testing Successful Login
- Recipe 104: Testing Login Failures
- Recipe 105: Using the "Logged In" Step
- Recipe 106: Testing Logout
- Recipe 107: Testing Password Reset Flow
- Recipe 108: Testing Session Persistence
- Recipe 109: Testing Role-Based Access Control
- Recipe 110: Testing Unauthorized Access Redirect
- Recipe 111: Testing "Remember Me" Functionality
- Recipe 112: Testing OAuth/Social Login
- Recipe 113: Testing Multi-User Workflows
- Recipe 114: Testing User Profile Management
- Recipe 115: Testing API Authentication

## Chapter 11: API Testing Recipes

File: `ch11-api-testing-recipes`

- Recipe 116: Setting Up the API Base URL
- Recipe 117: GET Requests
- Recipe 118: POST Requests with JSON Body
- Recipe 119: PUT Requests (Full Update)
- Recipe 120: PATCH Requests (Partial Update)
- Recipe 121: DELETE Requests
- Recipe 122: Setting Request Headers
- Recipe 123: Basic Authentication
- Recipe 124: Bearer Token Authentication
- Recipe 125: Form Data Requests
- Recipe 126: Response Status Code Assertions
- Recipe 127: Response Body Assertions
- Recipe 128: Response Header Assertions
- Recipe 129: Placeholder Substitution
- Recipe 130: Complete CRUD API Test
- Recipe 131: Testing Error Responses
- Recipe 132: Testing API Pagination
- Recipe 133: Debugging API Responses

## Chapter 12: Multi-Browser Testing

File: `ch12-multi-browser-testing`

- Recipe 134: Testing on Chromium (Default)
- Recipe 135: Testing on Firefox
- Recipe 136: Testing on WebKit (Safari)
- Recipe 137: Running Tests Across All Browsers
- Recipe 138: Headless vs Headed Mode
- Recipe 139: Controlling Browser Speed
- Recipe 140: Mobile Browser Emulation
- Recipe 141: Browser-Specific Tags
- Recipe 142: Installing Browser Binaries

## Chapter 13: Responsive and Mobile Testing

File: `ch13-responsive-mobile-testing`

- Recipe 143: Testing at Different Viewport Sizes
- Recipe 144: Testing Mobile Navigation (Hamburger Menu)
- Recipe 145: Testing Responsive Images
- Recipe 146: Testing Media Query Breakpoints
- Recipe 147: Testing Touch-Friendly Elements

## Chapter 14: Screenshot and Visual Testing

File: `ch14-screenshot-visual-testing`

- Recipe 148: Capturing Screenshots on Test Failure
- Recipe 149: Full-Page Screenshots
- Recipe 150: Element-Specific Screenshots
- Recipe 151: Organizing Screenshot Archives
- Recipe 152: Visual Regression with Screenshot Comparison
- Recipe 153: Attaching Screenshots to Reports

## Chapter 15: Accessibility Testing

File: `ch15-accessibility-testing`

- Recipe 154: Testing Keyboard Navigation
- Recipe 155: Testing Focus Management
- Recipe 156: Testing ARIA Labels and Roles
- Recipe 157: Testing Color Contrast
- Recipe 158: Testing Screen Reader Content

## Chapter 16: The PlaywrightWorld Deep Dive

File: `ch16-playwrightworld-deep-dive`

- Recipe 159: Adding Custom Properties to the World
- Recipe 160: Extending PlaywrightWorld
- Recipe 161: Multiple World Configurations

## Chapter 17: Writing Custom Step Definitions

File: `ch17-custom-step-definitions`

- Recipe 162: Your First Custom Given Step
- Recipe 163: Your First Custom When Step
- Recipe 164: Your First Custom Then Step
- Recipe 165: Steps with String Parameters
- Recipe 166: Steps with Integer Parameters
- Recipe 167: Steps with Data Tables
- Recipe 168: Steps with Doc Strings
- Recipe 169: Domain-Specific Steps
- Recipe 170: Flexible Step Patterns

## Chapter 18: Hooks and Lifecycle

File: `ch18-hooks-lifecycle`

- Recipe 171: Before Hook -- Browser Setup
- Recipe 172: After Hook -- Browser Cleanup
- Recipe 173: Screenshot on Failure
- Recipe 174: BeforeStep / AfterStep Hooks
- Recipe 175: Tagged Hooks (Conditional Setup)
- Recipe 176: BeforeAll / AfterAll (Global Setup/Teardown)
- Recipe 177: Database Cleanup in After Hook

## Chapter 19: Organizing a Large Test Suite

File: `ch19-organizing-large-test-suite`

- Recipe 178: Domain-Based Directory Structure
- Recipe 179: Step Definition Organization
- Recipe 180: Tag Naming Conventions
- Recipe 181: Test Suite Tiers
- Recipe 182: Environment-Specific Tags
- Recipe 183: Parallel Execution
- Recipe 184: Sharding Tests Across CI Workers
- Recipe 185: Running Specific Features

## Chapter 20: Design Patterns for Tests

File: `ch20-design-patterns-for-tests`

- Recipe 186: Helper Module Pattern
- Recipe 187: Test Data Builder Pattern
- Recipe 188: Factory Pattern for Test Data
- Recipe 189: The Page Object Pattern (When to Use with webship-js)
- Recipe 190: The Fixture Antipattern (and What to Do Instead)
- Recipe 191: DAMP Over DRY in Tests

## Chapter 21: When Tests Go Bad

File: `ch21-when-tests-go-bad`

- Recipe 192: Diagnosing Timing Issues
- Recipe 193: Fixing Race Conditions
- Recipe 194: Eliminating Shared State
- Recipe 195: Handling External Service Flakiness
- Recipe 196: Removing Fixture Data Dependencies
- Recipe 197: Making Assertions Resilient
- Recipe 198: Decoupling from CSS/HTML Structure
- Recipe 199: Replacing Sleeps with Smart Waits
- Recipe 200: Reducing Browser Tests with API Tests
- Recipe 201: Parallel Execution
- Recipe 202: Writing Features Stakeholders Want to Read
- Recipe 203: Using Ubiquitous Language

## Chapter 22: Debugging Techniques

File: `ch22-debugging-techniques`

- Recipe 204: Reading Cucumber Error Output
- Recipe 205: Using Dry-Run to Verify Step Matching
- Recipe 206: Running Tests in Headed Mode
- Recipe 207: Taking Screenshots Mid-Test
- Recipe 208: Browser Console Log Capture
- Recipe 209: Network Request Inspection
- Recipe 210: Video Recording of Test Runs

## Chapter 23: Test Maintenance

File: `ch23-test-maintenance`

- Recipe 211: Refactoring Steps When the UI Changes
- Recipe 212: Updating Tests for New Features
- Recipe 213: Removing Obsolete Tests
- Recipe 214: Managing Test Data Over Time
- Recipe 215: Code Review Checklist for Tests

## Chapter 24: Performance Optimization

File: `ch24-performance-optimization`

- Recipe 216: Measuring Test Suite Performance
- Recipe 217: Optimizing Wait Times
- Recipe 218: Moving Tests to the Right Level
- Recipe 219: Parallel Execution Configuration

## Chapter 25: CI/CD Integration

File: `ch25-cicd-integration`

- Recipe 220: GitHub Actions Setup
- Recipe 221: GitLab CI Setup
- Recipe 222: Jenkins Pipeline Setup
- Recipe 223: Test Reports in CI
- Recipe 224: Deployment Gate Testing

## Chapter 26: Testing CMS Applications

File: `ch26-testing-cms-applications`

- Recipe 225: Testing Content Creation Workflow
- Recipe 226: Testing Content Publishing
- Recipe 227: Testing Media Library
- Recipe 228: Testing CMS User Roles
- Recipe 229: Testing Taxonomy and Categories

## Chapter 27: Testing Single-Page Applications

File: `ch27-testing-spa`

- Recipe 230: Testing SPA Navigation
- Recipe 231: Handling Client-Side Routing
- Recipe 232: Testing State Persistence
- Recipe 233: Testing Lazy-Loaded Components
- Recipe 234: Testing API-Driven Components

## Chapter 29: BDD in the Age of AI

File: `ch29-bdd-age-of-ai`

- Recipe 235: Using AI to Generate Feature Files
- Recipe 236: Using AI to Generate Step Definitions
- Recipe 237: AI-Assisted Test Maintenance

## Chapter 30: Best Practices and Pro Tips

File: `ch30-best-practices-pro-tips`

- Recipe 238: The DAMP Principle
- Recipe 239: One Scenario, One Behavior
- Recipe 240: Scenarios as Stories
- Recipe 241: Avoiding God Steps
- Recipe 242: Avoiding Coupled Scenarios
- Recipe 243: Avoiding Implementation Testing
- Recipe 244: Running Three Amigos Sessions
- Recipe 245: Code Review for Features

## Chapter 31: The Webship-js AI Agent Ecosystem

File: `ch31-webship-js-ai-agent-ecosystem`

- Recipe 246: Installing the AI Agent
- Recipe 247: Using the AI Agent for Full Workflow
- Recipe 248: Agent-Generated Feature Files
- Recipe 249: Agent Debugging Failed Tests
- Recipe 250: The Agent Knowledge Base
- Recipe 251: Installing the Claude Plugin
- Recipe 252: The Eight MCP Tools
- Recipe 253: Using MCP Tools in Conversation
- Recipe 254: MCP Resources
- Recipe 255: The MCP Server Source Code
- Recipe 256: Installing Skills
- Recipe 257: The Four Skills
- Recipe 258: Skill Workflow -- From Zero to Tested
- Recipe 259: Context Loading in Skills
- Recipe 260: Agent File Structure
- Recipe 261: Extending the Agent
- Recipe 262: MCP Plugin Architecture
- Recipe 263: Skill File Structure

## Chapter 32: Real-World Testing -- International and Enterprise Websites

File: `ch32-real-world-testing-international-sites`

- Recipe 264: Testing the Homepage
- Recipe 265: Testing Multilingual Support
- Recipe 266: Testing Contact Forms on International Sites
- Recipe 267: Testing Navigation Hierarchies
- Recipe 268: Testing Publications and Document Downloads
- Recipe 269: Testing News and Press Releases
- Recipe 270: Testing Cookie Consent and Privacy
- Recipe 271: Testing the Services and Products Section
- Recipe 272: Testing Blog and Content Pages
- Recipe 273: Testing Events and Calendar
- Recipe 274: Testing Search Across the Entire Site
- Recipe 275: Testing Careers and Job Listings
- Recipe 276: Testing Data and Statistics Dashboards
- Recipe 277: API Testing for International Sites
- Recipe 278: Accessibility Audit for International Sites
- Recipe 279: Testing Mobile Responsiveness

## Chapter 33: The Complete Step Definition Reference with Examples

File: `ch33-complete-step-definition-reference`

- Recipe 280: All Navigation Patterns
- Recipe 281: Filling Fields by Label, Placeholder, and Name
- Recipe 282: Filling Fields by Attribute
- Recipe 283: Filling Multiple Fields with a Table
- Recipe 284: Pressing Buttons -- All Variants
- Recipe 285: Select, Check, Uncheck, Radio
- Recipe 286: Clicking Links and Buttons
- Recipe 287: Every Wait Pattern
- Recipe 288: Every Scroll Pattern
- Recipe 289: Text Assertions
- Recipe 290: Page and URL Assertions
- Recipe 291: Element Assertions
- Recipe 292: Link Assertions
- Recipe 293: Checkbox and Radio Assertions
- Recipe 294: Complete Modal Reference
- Recipe 295: Setup Steps
- Recipe 296: Request Steps
- Recipe 297: Response Assertion Steps
- Recipe 298: Testing AJAX-Loaded Content
- Recipe 299: Testing Dynamically Rendered Elements

## Chapter 34: Advanced Selectors -- Named Locators, Spatial Relations, Viewports

File: `ch34-advanced-selectors`

- Recipe 310: Registering a Named Selector Inline
- Recipe 311: Defining Selectors in Bulk
- Recipe 312: Loading Selectors from a JSON File
- Recipe 313: Asserting Visibility with Named Selectors
- Recipe 314: Spatial Relation Assertions
- Recipe 315: Viewport Breakpoints by Name
- Recipe 316: Clicking by Named Selector
- Recipe 317: Focus and Text Selection
- Recipe 318: Debugging the Selector Registry
- Recipe 319: Layering Strategy for a Large Project
- Recipe 320: Selectors with Responsive Tests

## Chapter 33: The Complete Step Definition Reference with Examples

File: `ch33-complete-step-definition-reference`

- Recipe 331: Manual Screenshot Capture
- Recipe 332: Full Selector-System Reference
- Recipe 333: Spatial Relation Assertions
- Recipe 334: Named Breakpoints

## Chapter 35: Structured Prompt-Driven Development with Webship-js

File: `ch35-spdd-webship`

- Recipe 336: Writing a Structured Prompt as a Webship-js Feature
- Recipe 337: The SPDD Loop with AI-Generated Code
- Recipe 338: When Reality Diverges, Fix the Prompt First
- Recipe 339: Three SPDD Skills Mapped to Webship-js
- Recipe 340: SPDD-Style Prompt Templates for AI Agents
- Recipe 341: The webship-js Stage Map
- Recipe 342: SPDD-Driven CI Gate

## Chapter 36: Web-First Assertions

File: `ch36-web-first-assertions`

- Recipe 343: Asserting Element Visibility With a Budget
- Recipe 344: Asserting Element Is Hidden
- Recipe 345: Asserting Element Is Attached
- Recipe 346: Asserting Focused Element
- Recipe 347: Asserting Enabled / Disabled
- Recipe 348: Asserting Editable
- Recipe 349: Text-Containment Assertion With Budget
- Recipe 350: Exact Text Assertion
- Recipe 351: Value Assertion on Inputs
- Recipe 352: Class Assertion With Budget
- Recipe 353: Attribute Assertion
- Recipe 354: Element Count Assertion

## Chapter 37: Iframe Testing

File: `ch37-iframe-testing`

- Recipe 355: Switching to an Iframe by Name
- Recipe 356: Switching to an Iframe by Title
- Recipe 357: Switching by Locator
- Recipe 358: Clicking a Button Inside an Iframe
- Recipe 359: Asserting Text Inside an Iframe
- Recipe 360: Filling a Field Inside an Iframe by Attribute
- Recipe 361: Clicking by Attribute Inside an Iframe
- Recipe 362: Negative Iframe Text Assertion
- Recipe 363: Nested Iframes
- Recipe 364: Returning to the Root Document

## Chapter 38: Clock Mocking and Time Travel

File: `ch38-clock-mocking`

- Recipe 365: Freezing System Time at a Known Instant
- Recipe 366: Advancing the Clock by Milliseconds
- Recipe 367: Advancing by Seconds
- Recipe 368: Advancing by Minutes
- Recipe 369: Pausing the Clock
- Recipe 370: Resuming the Clock
- Recipe 371: Settling Pending Timers
- Recipe 372: Testing a Daily Cron Boundary
- Recipe 373: Testing a Trial Expiry Banner
- Recipe 374: Avoiding Real Sleeps in Date Tests

## Chapter 39: Network Mocking and Request Recording

File: `ch39-network-mocking`

- Recipe 375: Returning a Mock Status Code
- Recipe 376: Returning a Mock Status With Body
- Recipe 377: Returning a Mock JSON Body
- Recipe 378: Blocking a URL Entirely
- Recipe 379: Delaying a URL
- Recipe 380: Asserting a Request Was Made
- Recipe 381: Asserting Any-Method Request
- Recipe 382: Asserting No Request Was Made
- Recipe 383: Mocking Search Results
- Recipe 384: Combining Block + Mock for Robust Tests
- Recipe 385: Simulating Offline Mode
- Recipe 386: Asserting Request Method Counts

## Chapter 40: File Downloads and Video Recording

File: `ch40-downloads-video`

- Recipe 387: Downloading a File from a Link
- Recipe 388: Downloading by Partial File Name
- Recipe 389: Downloading Directly from a URL
- Recipe 390: Asserting Downloaded File Contents
- Recipe 391: Asserting ZIP Archive Contents
- Recipe 392: ZIP Contents by Partial Name
- Recipe 393: Negative ZIP Assertion
- Recipe 394: Recording Video of a Test Run
- Recipe 395: Saving Video With a Custom Name
- Recipe 396: Printing the Video Path

## Chapter 41: XML and YAML Response Testing

File: `ch41-xml-yaml-testing`

- Recipe 397: Asserting an XML Element Exists
- Recipe 398: Asserting XML Element Value
- Recipe 399: Asserting XML Attribute Value
- Recipe 400: Asserting XML Element Count
- Recipe 401: Asserting XML Namespace Use
- Recipe 402: Asserting a YAML Element Exists
- Recipe 403: Asserting YAML Element Value
- Recipe 404: Asserting YAML Value Type
- Recipe 405: Asserting YAML Numeric Range
- Recipe 406: Asserting YAML Array Contents
- Recipe 407: Asserting YAML Has Exactly the Expected Keys
- Recipe 408: Asserting YAML Document Count and No Duplicates

## Chapter 42: Pointer Actions, Drag and Drop, Keyboard

File: `ch42-pointer-actions`

- Recipe 409: Double-Click to Edit Inline
- Recipe 410: Right-Click for Context Menu
- Recipe 411: Middle-Click to Open in New Tab
- Recipe 412: Hover to Reveal Tooltip
- Recipe 413: Tap Gesture on Mobile
- Recipe 414: Drag and Drop Between Lists
- Recipe 415: Click With a Modifier Key
- Recipe 416: Pressing a Single Key
- Recipe 417: Pressing a Key Combination
- Recipe 418: Pressing Keys on a Specific Element

## Chapter 43: Advanced Field Types

File: `ch43-advanced-field-types`

- Recipe 419: Filling a Color Picker
- Recipe 420: Filling a Single Datetime Field
- Recipe 421: Filling Only the Date Part
- Recipe 422: Datetime Ranges
- Recipe 423: Multi-Value Chip Fields
- Recipe 424: Filling a WYSIWYG Editor
- Recipe 425: Selecting Text Inside a Field
- Recipe 426: Selecting a Character Range
- Recipe 427: Selecting All Text
- Recipe 428: Field State Assertions

## Chapter 44: JavaScript Errors and Tester-Friendly Error Handling

File: `ch44-javascript-and-friendly-errors`

- Recipe 429: Asserting No JavaScript Errors
- Recipe 430: Asserting No JavaScript Warnings
- Recipe 431: Matching Errors Against a Pattern
- Recipe 432: Printing Errors for Debugging
- Recipe 433: Combining Console Checks With Web-First Matchers
- Recipe 434: Friendly Error in Action
- Recipe 435: Humanizing Selector Errors
- Recipe 436: Per-Scenario Hooks for JavaScript Mode
- Recipe 437: Filtering Stdout in Reports
- Recipe 438: Capturing the First Error
- Recipe 439: Asserting Specific Errors Are Allowed
- Recipe 440: Asserting Console Cleanliness for the Whole Suite
- Recipe 441: Asserting Page Errors on Navigation
- Recipe 442: Catching Synchronous Validation Errors
- Recipe 443: Differentiating Errors and Warnings
- Recipe 444: Watching for Specific Error Types
- Recipe 445: Asserting Warning Count
- Recipe 446: Tracing Errors With Source Location
- Recipe 447: Asserting Only the First Page Error
- Recipe 448: Hook-Level Console Recording
- Recipe 449: Resetting Errors Mid-Scenario
- Recipe 450: The Standard Health Block

## Chapter 45: CI/CD Provider Deep-Dive

File: `ch45-cicd-providers`

- Recipe 451: GitHub Actions
- Recipe 452: GitLab CI
- Recipe 453: Bitbucket Pipelines
- Recipe 454: CircleCI
- Recipe 455: Travis CI
- Recipe 456: Jenkins
- Recipe 457: Azure Pipelines
- Recipe 458: AWS CodeBuild
- Recipe 459: Google Cloud Build
- Recipe 460: TeamCity
- Recipe 461: Semaphore
- Recipe 462: Drone CI
- Recipe 463: Woodpecker CI
- Recipe 464: Forgejo Actions
- Recipe 465: Harness CI
- Recipe 466: Bamboo Data Center
- Recipe 467: Codefresh
- Recipe 468: Octopus Deploy (CD-Only)
- Recipe 469: Codeship (Retired)
- Recipe 470: Choosing a Provider

## Chapter 46: Video Recording Deep-Dive

File: `ch46-video-recording`

- Recipe 511: Recording an Entire Scenario
- Recipe 512: Recording With a Custom Name
- Recipe 513: Recording Only on Failure
- Recipe 514: Recording Only With a Tag
- Recipe 515: Custom Video Size
- Recipe 516: Recording at the Viewport Size
- Recipe 517: Saving Videos to a Custom Directory
- Recipe 518: Per-Scenario Video Path
- Recipe 519: Printing the Video Path
- Recipe 520: Combining Video With Screenshots
- Recipe 521: Recording in Headless and Headed Modes
- Recipe 522: Slowing Down for the Camera
- Recipe 523: Storing Videos to S3 or GCS
- Recipe 524: Cleaning Up Old Videos
- Recipe 525: Auto-Embedding Videos in the HTML Report

## Chapter 47: Lessons from a Large Distribution

File: `ch47-lessons-from-a-large-distribution`

- Recipe 526: Smoke First, Then Depth
- Recipe 527: Environment-Aware Tags
- Recipe 528: The "Logged In As" Custom Step
- Recipe 529: Test User Fixtures
- Recipe 530: Multi-Step Scenarios That Mirror Real Workflows
- Recipe 531: The Background Block
- Recipe 532: Tag-Driven Test Selection
- Recipe 533: The Three-File Setup
- Recipe 534: The Site-Status Sentinel
- Recipe 535: The "It Doesn't Crash" Scenario
- Recipe 536: The Permission Matrix
- Recipe 537: The Audit Trail Test
- Recipe 538: The JSON-API Contract Test
- Recipe 539: The Tour Test
- Recipe 540: The Persistent-Login Test
- Recipe 541: The Password-Reset Flow
- Recipe 542: The Content-Editor Workflow
- Recipe 543: The Image-Upload Workflow
- Recipe 544: The "Masquerade" Pattern
- Recipe 545: The Cache-Invalidation Test
- Recipe 546: The Cross-Browser Smoke
- Recipe 547: The Update-Path Test
- Recipe 548: The Performance-Regression Sentinel
- Recipe 549: The "No Broken Images" Sweep
- Recipe 550: The Pre-Release Suite
- Recipe 551: The "Tests Run In Parallel" Lesson
- Recipe 552: The "One Scenario, One Idea" Rule
- Recipe 553: The DAMP Principle for Tests
- Recipe 554: Test Data as Code
- Recipe 555: The Lessons-Learned Convention
- Recipe 556: The Webship-js Origin Story
- Recipe 557: The Drupal-First, Framework-Agnostic Path
- Recipe 558: Our Own Stack as Reference Implementation
- Recipe 559: What We Got Wrong (And Then Fixed)
- Recipe 560: The Long Game

## Chapter 48: Storage, Cookies, and Selectors -- Deep Dive

File: `ch48-storage-cookies-selectors`

- Recipe 566: Setting a Cookie
- Recipe 567: Removing a Cookie
- Recipe 568: Clearing All Cookies
- Recipe 569: Asserting Cookie Exists by Exact Name
- Recipe 570: Asserting Cookie by Partial Name
- Recipe 571: Asserting Cookie Value
- Recipe 572: Asserting Cookie Value by Substring
- Recipe 573: The Four-Way Cookie Matrix
- Recipe 574: LocalStorage Setting and Removal
- Recipe 575: Clearing All LocalStorage
- Recipe 576: Session Storage Set and Remove
- Recipe 577: Storage Hook Pattern
- Recipe 578: Defining a Single Named Selector Inline
- Recipe 579: Defining Multiple Selectors in Bulk
- Recipe 580: Loading Selectors From a JSON File
- Recipe 581: Adding Selectors From a File Mid-Scenario
- Recipe 582: Defining XPath Selectors
- Recipe 583: Printing the Active Selector Registry
- Recipe 584: CSS Property Assertions
- Recipe 585: Negated CSS Property Assertions
- Recipe 586: Spatial Relations Between Elements
- Recipe 587: Element Ordering
- Recipe 588: Top-Offset Asserts
- Recipe 589: Setting Custom Breakpoints
- Recipe 590: Multi-Viewport Smoke Sweep
- Recipe 591: Cookie + Storage Hybrid Hook
- Recipe 592: Selector Inheritance via worldParameters
- Recipe 593: Cookie-Driven Feature-Flag Test
- Recipe 594: Storage-Driven Multi-Step Wizard Test
- Recipe 595: Asserting Cookie Path/Domain
- Recipe 596: IndexedDB Cleanup (Custom)
- Recipe 597: Service Worker Reset
- Recipe 598: Network Cache Bypass
- Recipe 599: Hybrid Cookie + Selectors Pattern
- Recipe 600: The State-Setup Hook Pattern

## Chapter 49: Reference Patterns Library

File: `ch49-reference-patterns`

- Recipe 601: The Two-Line Smoke Boot
- Recipe 602: The Status-Sentinel
- Recipe 603: The Pre-Test Database Seed
- Recipe 604: The Auth Storage State
- Recipe 605: The Role-Based Storage State
- Recipe 606: The Multi-Factor Mock
- Recipe 607: The Sticky-Header Guard
- Recipe 608: The Footer-Anchor Test
- Recipe 609: The Print Stylesheet Test
- Recipe 610: The High-Contrast Test
- Recipe 611: The Reduced-Motion Test
- Recipe 612: The Dark-Mode System Preference
- Recipe 613: The Slow-Network Smoke
- Recipe 614: The Offline Smoke
- Recipe 615: The Resource-Budget Guard
- Recipe 616: The Third-Party-Free Smoke
- Recipe 617: The Time-To-Interactive Guard
- Recipe 618: The Schema Match
- Recipe 619: The Error-Shape Contract
- Recipe 620: The Pagination Contract
- Recipe 621: The Idempotent-POST Guard
- Recipe 622: The Rate-Limit Header
- Recipe 623: The Required-Field Sweep
- Recipe 624: The Email-Validation Sweep
- Recipe 625: The Password-Strength Bar
- Recipe 626: The CSRF Token Refresh
- Recipe 627: The Autosave Test
- Recipe 628: The File-Size Validation
- Recipe 629: The Search-As-You-Type Test
- Recipe 630: The No-Results Test
- Recipe 631: The Search-Suggestion Test
- Recipe 632: The Highlight Test
- Recipe 633: The Search-Result-Count Test
- Recipe 634: The Breadcrumb Test
- Recipe 635: The Active-Menu-Item Test
- Recipe 636: The Skip-Link Test
- Recipe 637: The Back-Navigation Test
- Recipe 638: The Language-Switch Test
- Recipe 639: The RTL Layout Test
- Recipe 640: The Currency-Formatting Test
- Recipe 641: The Date-Locale Test
- Recipe 642: The AA Audit Sweep
- Recipe 643: The Critical-Only Audit
- Recipe 644: The Heading-Hierarchy Test
- Recipe 645: The Image-Alt Sweep
- Recipe 646: The Form-Label Sweep
- Recipe 647: The Focus-Ring Test
- Recipe 648: The Stale-Element Guard
- Recipe 649: The Race-Condition Guard
- Recipe 650: The Slow-Render Guard
- Recipe 651: The Error-Boundary Test
- Recipe 652: The Flaky-Quarantine
- Recipe 653: The WIP Tag
- Recipe 654: The Scenario-Per-Bug
- Recipe 655: The Smoke-as-Doc Convention
- Recipe 656: The "One Failure, One Cause" Test
- Recipe 657: The Sharded Run
- Recipe 658: The Browser-Matrix Run
- Recipe 659: The Always-Upload-Reports Step
- Recipe 660: The Test-Run Annotation
- Recipe 661: The Headed-Debug Mode
- Recipe 662: The Snippet-Generation Mode
- Recipe 663: The Pause-on-Failure Mode
- Recipe 664: The Single-Step Retry
- Recipe 665: The Drupal Pattern
- Recipe 666: The WordPress Pattern
- Recipe 667: The Laravel Pattern
- Recipe 668: The React-SPA Pattern
- Recipe 669: The Daily Smoke Run
- Recipe 670: The Weekly Full Run
- Recipe 671: The Pre-Release Sweep
- Recipe 672: The Cross-Project Step Sharing
- Recipe 673: The Test-Driven Bug Workflow
- Recipe 674: The "Tests as Specs" Conversation
- Recipe 675: The Long View

## Chapter 50: Patterns vs Anti-Patterns

File: `ch50-patterns-vs-antipatterns`

- Recipe 676: When a Built-In Step Wins
- Recipe 677: When a Custom Step Wins
- Recipe 678: The "Working Header" Pattern
- Recipe 679: The "Working Footer" Pattern
- Recipe 680: The "Brand Page" Pattern
- Recipe 681: The Anti-Pattern -- Hiding Business Logic in a Step
- Recipe 682: The Anti-Pattern -- Premature Extraction
- Recipe 683: The Anti-Pattern -- Over-Specific Regex
- Recipe 684: The Anti-Pattern -- Stateful Custom Steps That Leak
- Recipe 685: The Anti-Pattern -- Inline Conditional Logic
- Recipe 686: The Smart-Decision Flowchart
- Recipe 687: Naming Custom Steps Well
- Recipe 688: One Step File Per Domain Concern
- Recipe 689: The Three-Line Test for Extraction
- Recipe 690: When to Walk Back a Custom Step
- Recipe 691: The Anti-Pattern -- Replacing Built-Ins Out of Habit
- Recipe 692: The Anti-Pattern -- Too Much State in the World
- Recipe 693: The Pattern -- Step Composition
- Recipe 694: The Pattern -- Selectors Live in custom.js, Texts Live in Fixtures
- Recipe 695: The Pattern -- Reuse the Built-In Smart-Wait
- Recipe 696: The Pattern -- Custom Step + Built-In Assertion
- Recipe 697: The Pattern -- Negate via Built-Ins, Not Custom
- Recipe 698: The Pattern -- Custom Step With a Data Table
- Recipe 699: The Anti-Pattern -- Custom Steps That Do Browser Things Already Solved
- Recipe 700: The Long View on Custom Steps

## Chapter 51: Foundations -- Wisdom From the TDD and BDD Canon

File: `ch51-tdd-bdd-canon`

- Recipe 701: Red, Green, Refactor (Beck, 2002)
- Recipe 702: Triangulation (Beck)
- Recipe 703: BDD as Translation (North, 2006)
- Recipe 704: The Ubiquitous Language (Evans, 2003; North, 2006)
- Recipe 705: Three Amigos (Adzic, 2011)
- Recipe 706: Living Documentation (Adzic)
- Recipe 707: The Imperative-Declarative Test (North; Cucumber Book)
- Recipe 708: The Cucumber Lineage (Hellesøy; Wynne)
- Recipe 709: Walking Skeleton (Freeman & Pryce, 2009)
- Recipe 710: Outside-In vs Inside-Out (GOOS)
- Recipe 711: Test Doubles -- Dummy, Fake, Stub, Spy, Mock (Meszaros; Fowler)
- Recipe 712: Mockists vs Classicists (Fowler)
- Recipe 713: The Test Pyramid (Cohn, 2009)
- Recipe 714: The Testing Trophy (Dodds, 2018)
- Recipe 715: The Honeycomb (Schaffer, 2018)
- Recipe 716: Test as Specification (Beck; Adzic)
- Recipe 717: Refactor Tests Too (Beck)
- Recipe 718: Tell, Don't Ask (in Tests) (Hunt & Thomas)
- Recipe 719: The Saff Squeeze (Beck; Saff)
- Recipe 720: The Single Responsibility Test (Beck; SOLID)
- Recipe 721: Property-Based Testing (Hughes; Hypothesis)
- Recipe 722: Mutation Testing (Osherove)
- Recipe 723: Tests as a Conversation (Adzic; Liz Keogh)
- Recipe 724: Examples as Tests, Tests as Documentation (Adzic)
- Recipe 725: The Walking-Backwards Mistake (Adzic)
- Recipe 726: The Coverage Trap (Beck)
- Recipe 727: Tests as a Safety Net (Beck)
- Recipe 728: Don't Test the Framework (Fowler; Kent Beck)
- Recipe 729: The Right Failure Message (Beck)
- Recipe 730: One Failure, One Diagnosis (Beck)
- Recipe 731: The First Test Hardest (Beck)
- Recipe 732: Tests Are an Honest Record (Beck)
- Recipe 733: Refactoring Without Tests Is Editing (Feathers; Fowler)
- Recipe 734: The Test Coverage / Behaviour Coverage Distinction (Adzic)
- Recipe 735: BDD is About Communication (North; Adzic; Keogh)
- Recipe 736: Don't Skip the Refactor (Beck)
- Recipe 737: Test Names as Sentences (Beck)
- Recipe 738: Beyond Green and Red -- The Pending Test (North; Cucumber Book)
- Recipe 739: The Definition of Done (Adzic; Crispin & Gregory)
- Recipe 740: Acceptance Tests Are Slow on Purpose (Cohn; Fowler)
- Recipe 741: Failure as Feedback (Beck)
- Recipe 742: The Test Suite as Product (Adzic)
- Recipe 743: Tests as Designer (Beck)
- Recipe 744: The Discipline of Small Steps (Beck)
- Recipe 745: The Two Heuristics for Test Names (Beck; Fowler)
- Recipe 746: The Edge Case Hunt (Cucumber Book)
- Recipe 747: The Definition of Ready (Crispin & Gregory)
- Recipe 748: The Production Test (Crispin & Gregory)
- Recipe 749: Test Heuristics (James Bach; Lisa Crispin)
- Recipe 750: The Long Discipline (Beck; Adzic; Wynne)
