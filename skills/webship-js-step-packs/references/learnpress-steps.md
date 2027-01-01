# @webship-js/learnpress-steps

> Source: @webship-js/learnpress-steps 2.0.2 (npm, MIT), https://github.com/webship/learnpress-steps. Generated 2027-01-01 by scripts/refresh-knowledge.sh.

## Contents

- When I go to the course list
- Then the course list should show "Webship Testing Basics"
- Then the course list should show "Webship Advanced Testing", "Webship Testing Basics" in this order
- Then the course "Webship Testing Basics" of the list should read "2 Lessons"
- When I search the courses for "Advanced"
- When I order the courses by "Title a-z"
- When I go to the course "Webship Testing Basics"
- Then the curriculum should show the section "Getting started" with "What a scenario is", "Steps and features"
- Then the course should show "Lesson" as "2 Lessons"
- Then the instructor of the course should be "Instructor Test"
- Then the course page should offer "Start Now"
- When I start a new course "Webship test course"
- When I add the section "Webship test section" to the curriculum
- When I add the lesson "Webship test lesson" to the section "Webship test section"
- When I publish the course
- Then the course should be "Pending Review"
- Then the curriculum should count "1 Section" and "2 Items"
- Given there is no course "Webship test course"
- When I start the course "Webship Testing Basics"
- When I open "What a scenario is" in the course "Webship Testing Basics"
- When I complete the lesson
- Then the course should say "Congrats! You have completed “What a scenario is”."
- Then the progress of the course should be "1 of 3 items"
- Then the item "What a scenario is" should be completed
- When I go to my courses
- When I open the "Quizzes" tab of my profile
- Then my profile should count "Enrolled Course" as "1"
- Then my profile should list "Webship Testing Basics" with "0%"
- When I start the quiz "Basics quiz" of the course "Webship Testing Basics"
- When I answer "True" to "A feature holds scenarios."
- When I finish the quiz
- Then the quiz should be passed
- Then the quiz result should show "Points" as "3 / 3"
- When I review the quiz
- Then the question "A feature holds scenarios." should show "True" as the right answer
- When I retake the quiz
- Then the quiz should offer "Retake (2)"
- Then the "Review courses" option should be on
- Then the administration should list the course "Webship Testing Basics" with "2 Sections 2 Lessons 1 Quiz"

Cucumber step definitions for courses on WordPress with LearnPress, a plugin for webship-js (Playwright and Cucumber): the course list and a course page (its curriculum and instructor), enrolling in a free course, lessons opened and completed, quizzes started, answered, finished, reviewed and retaken, the student's profile (courses, progress, quizzes), the instructor's course editor (a course with a section, a lesson and a quiz) and the course settings. It brings @webship-js/wordpress-steps along for the login and the administration area.

- Install: `npm install --save-dev @webship-js/learnpress-steps`
- npm: https://www.npmjs.com/package/@webship-js/learnpress-steps
- Source: https://github.com/webship/learnpress-steps
- Docs: https://webship.co/docs/webship-js/2.0.x/learnpress-step-definitions
- Load it: add `'node_modules/@webship-js/learnpress-steps/tests/step-definitions/*.steps.js'` to `require` in cucumber.js, after the webship-js steps (the pack's README has the details).

## Steps (39)

### When I go to the course list

Open the course list (the plugin's "Courses" page) and wait for its rows.

```gherkin
When I go to the course list
Given I am on the course list
When I go to the course list
Given I am on the course list
When I go to the course list
```

Pattern: `/^(?:I go to|I am on) the course list$/`

Docs: https://webship.co/docs/webship-js/2.0.x/learnpress-step-definitions/when-i-go-to-the-course-list

### Then the course list should show "Webship Testing Basics"

The course list shows a course, by its title, or does not.

```gherkin
Then the course list should show "Webship Testing Basics"
Then the course list should not show "Webship test course"
Then the course list should show "Webship Advanced Testing"
And the course list should not show "Webship Testing Basics"
And the course list should show "Webship Testing Basics"
```

Pattern: `/^the course list should( not)? show "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/learnpress-step-definitions/then-the-course-list-should-show

### Then the course list should show "Webship Advanced Testing", "Webship Testing Basics" in this order

The course list shows these courses, in this order (others may come between them).

```gherkin
Then the course list should show "Webship Advanced Testing", "Webship Testing Basics" in this order
Then the course list should show "Webship Testing Basics", "Webship Advanced Testing" in this order
And the course list should show "Webship Advanced Testing", "Webship Testing Basics" in this order
And the course list should show "Webship Testing Basics", "Webship Advanced Testing" in this order
Then the course list should show "Webship Testing Basics", "Webship Advanced Testing" in this order
```

Pattern: `/^the course list should show ((?:"[^"]*",? ?)+) in this order$/`

Docs: https://webship.co/docs/webship-js/2.0.x/learnpress-step-definitions/then-the-course-list-should-show-in-this-order

### Then the course "Webship Testing Basics" of the list should read "2 Lessons"

The row of a course in the course list reads a text: its instructor ("by Instructor Test"), its counts ("2 Lessons", "1 Student"), its price ("Free").

```gherkin
Then the course "Webship Testing Basics" of the list should read "2 Lessons"
Then the course "Webship Testing Basics" of the list should read "1 Student"
Then the course "Webship Advanced Testing" of the list should read "Free"
And the course "Webship Advanced Testing" of the list should read "by Instructor Test"
And the course "Webship Testing Basics" of the list should not read "0 Students"
```

Pattern: `/^the course "([^"]*)" of the list should( not)? read "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/learnpress-step-definitions/then-the-course-of-the-list-should-read

### When I search the courses for "Advanced"

Search the course list ("Search courses..."): the list shows the courses whose title holds the words.

```gherkin
When I search the courses for "Advanced"
When I search the courses for "Basics"
When I search the courses for "Webship"
And I search the courses for "Testing"
And I search the courses for "nothing like this"
```

Pattern: `/^I search the courses for "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/learnpress-step-definitions/when-i-search-the-courses-for

### When I order the courses by "Title a-z"

Order the course list by a choice of its select ("Newly published", "Title a-z", "Title z-a", "Price high to low", "Price low to high", "Popular").

```gherkin
When I order the courses by "Title a-z"
When I order the courses by "Title z-a"
When I order the courses by "Newly published"
And I order the courses by "Popular"
And I order the courses by "Price low to high"
```

Pattern: `/^I order the courses by "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/learnpress-step-definitions/when-i-order-the-courses-by

### When I go to the course "Webship Testing Basics"

Open the page of a course, by its title.

```gherkin
When I go to the course "Webship Testing Basics"
Given I am on the course "Webship Advanced Testing"
When I go to the course "Webship Advanced Testing"
Given I am on the course "Webship Testing Basics"
When I go to the course "Webship Testing Basics"
```

Pattern: `/^(?:I go to|I am on) the course "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/learnpress-step-definitions/when-i-go-to-the-course

### Then the curriculum should show the section "Getting started" with "What a scenario is", "Steps and features"

The curriculum of the course page shows a section, with these items in it (a section the page shows closed lists its items once opened: the step opens it).

```gherkin
Then the curriculum should show the section "Getting started" with "What a scenario is", "Steps and features"
Then the curriculum should show the section "Check what you learned" with "Basics quiz"
Then the curriculum should show the section "Running a suite" with "Tags and hooks"
And the curriculum should show the section "Getting started" with "What a scenario is"
And the curriculum should show the section "Check what you learned" with "Basics quiz"
```

Pattern: `/^the curriculum should show the section "([^"]*)" with ((?:"[^"]*",? ?)+)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/learnpress-step-definitions/then-the-curriculum-should-show-the-section-with

### Then the course should show "Lesson" as "2 Lessons"

The details of the course (the box beside its curriculum) show a value for a label: "Student", "Duration", "Lesson", "Quiz", "Level".

```gherkin
Then the course should show "Lesson" as "2 Lessons"
Then the course should show "Quiz" as "1 Quiz"
Then the course should show "Level" as "All levels"
And the course should show "Duration" as "2 Weeks"
And the course should show "Student" as "1 Student"
```

Pattern: `/^the course should show "([^"]*)" as "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/learnpress-step-definitions/then-the-course-should-show-as

### Then the instructor of the course should be "Instructor Test"

The course page shows its instructor by name.

```gherkin
Then the instructor of the course should be "Instructor Test"
And the instructor of the course should be "Instructor Test"
Then the instructor of the course should be "Instructor Test"
And the instructor of the course should be "Instructor Test"
Then the instructor of the course should be "Instructor Test"
```

Pattern: `/^the instructor of the course should be "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/learnpress-step-definitions/then-the-instructor-of-the-course-should-be

### Then the course page should offer "Start Now"

The course page offers a button: "Start Now" (a free course, not enrolled), "Continue" (enrolled), "Buy Now".

```gherkin
Then the course page should offer "Start Now"
Then the course page should offer "Continue"
And the course page should not offer "Start Now"
And the course page should not offer "Continue"
Then the course page should offer "Start Now"
```

Pattern: `/^the course page should( not)? offer "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/learnpress-step-definitions/then-the-course-page-should-offer

### When I start a new course "Webship test course"

Open the course editor for a new course and give it a title (nothing is saved yet). The course goes once the scenario ends.

```gherkin
When I start a new course "Webship test course"
And I start a new course "Webship test course"
When I start a new course "Webship test course two"
And I start a new course "Webship test course two"
When I start a new course "Webship test course"
```

Pattern: `/^I start a new course "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/learnpress-step-definitions/when-i-start-a-new-course

### When I add the section "Webship test section" to the curriculum

Add a section to the curriculum of the course in the editor ("Create a new section", "Add Section").

```gherkin
When I add the section "Webship test section" to the curriculum
And I add the section "Webship test section" to the curriculum
When I add the section "Webship test part two" to the curriculum
And I add the section "Webship test part two" to the curriculum
When I add the section "Webship test section" to the curriculum
```

Pattern: `/^I add the section "([^"]*)" to the curriculum$/`

Docs: https://webship.co/docs/webship-js/2.0.x/learnpress-step-definitions/when-i-add-the-section-to-the-curriculum

### When I add the lesson "Webship test lesson" to the section "Webship test section"

Add a new lesson or a new quiz to a section of the curriculum ("New Lesson" / "New Quiz", its title, "Add Lesson" / "Add Quiz"). It goes once the scenario ends.

```gherkin
When I add the lesson "Webship test lesson" to the section "Webship test section"
When I add the quiz "Webship test quiz" to the section "Webship test section"
And I add the lesson "Webship test lesson two" to the section "Webship test section"
And I add the quiz "Webship test quiz" to the section "Webship test part two"
When I add the lesson "Webship test lesson" to the section "Webship test part two"
```

Pattern: `/^I add the (lesson|quiz) "([^"]*)" to the section "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/learnpress-step-definitions/when-i-add-the-lesson-to-the-section

### When I publish the course

Publish the course in the editor ("Publish"). An instructor's course then waits for the administrator's review ("Pending Review"), as the course settings ask by default.

```gherkin
When I publish the course
And I publish the course
When I publish the course
And I publish the course
When I publish the course
```

Pattern: `/^I publish the course$/`

Docs: https://webship.co/docs/webship-js/2.0.x/learnpress-step-definitions/when-i-publish-the-course

### Then the course should be "Pending Review"

The status of the course in the editor: "Published", "Pending Review", "Draft".

```gherkin
Then the course should be "Pending Review"
Then the course should be "Published"
And the course should be "Draft"
And the course should be "Pending Review"
Then the course should be "Published"
```

Pattern: `/^the course should be "(Published|Pending Review|Draft|Private|Scheduled)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/learnpress-step-definitions/then-the-course-should-be

### Then the curriculum should count "1 Section" and "2 Items"

The curriculum box of the editor counts the course's sections and items ("1 Section", "2 Items").

```gherkin
Then the curriculum should count "1 Section" and "2 Items"
Then the curriculum should count "2 Sections" and "3 Items"
And the curriculum should count "1 Section" and "1 Item"
And the curriculum should count "0 Sections" and "0 Items"
Then the curriculum should count "1 Section" and "2 Items"
```

Pattern: `/^the curriculum should count "([^"]*)" and "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/learnpress-step-definitions/then-the-curriculum-should-count-and

### Given there is no course "Webship test course"

No course, lesson or quiz of this title is on the site (whatever its status): one left by an earlier run goes now.

```gherkin
Given there is no course "Webship test course"
Given there is no lesson "Webship test lesson"
Given there is no quiz "Webship test quiz"
And there is no course "Webship test course two"
And there is no lesson "Webship test lesson two"
```

Pattern: `/^there is no (course|lesson|quiz) "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/learnpress-step-definitions/given-there-is-no-course

### When I start the course "Webship Testing Basics"

Enrol in a free course, as the account logged in: its page's "Start Now" (a course that starts by itself opens its first item). The enrolment, and the order the plugin records for it, go when the scenario ends.

```gherkin
When I start the course "Webship Testing Basics"
When I start the course "Webship Advanced Testing"
And I start the course "Webship Testing Basics"
And I start the course "Webship Advanced Testing"
When I start the course "Webship Testing Basics"
```

Pattern: `/^I start the course "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/learnpress-step-definitions/when-i-start-the-course

### When I open "What a scenario is" in the course "Webship Testing Basics"

Open an item of a course's curriculum (a lesson or a quiz), by its title, as the account logged in.

```gherkin
When I open "What a scenario is" in the course "Webship Testing Basics"
When I open "Basics quiz" in the course "Webship Testing Basics"
When I open "Steps and features" in the course "Webship Testing Basics"
And I open "Tags and hooks" in the course "Webship Advanced Testing"
And I open "What a scenario is" in the course "Webship Testing Basics"
```

Pattern: `/^I open "([^"]*)" in the course "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/learnpress-step-definitions/when-i-open-in-the-course

### When I complete the lesson

Complete the lesson the page shows ("Complete"), answering the plugin's question yes. A course that moves on by itself opens its next item.

```gherkin
When I complete the lesson
And I complete the lesson
When I complete the lesson
And I complete the lesson
When I complete the lesson
```

Pattern: `/^I complete the lesson$/`

Docs: https://webship.co/docs/webship-js/2.0.x/learnpress-step-definitions/when-i-complete-the-lesson

### Then the course should say "Congrats! You have completed “What a scenario is”."

The plugin's message on the page (the box it shows after an action) says a text.

```gherkin
Then the course should say "Congrats! You have completed “What a scenario is”."
Then the course should say "You have completed"
And the course should say "Congrats!"
And the course should say "Congrats! You have completed “Steps and features”."
Then the course should say "You have completed “Tags and hooks”."
```

Pattern: `/^the course should say "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/learnpress-step-definitions/then-the-course-should-say

### Then the progress of the course should be "1 of 3 items"

The progress of the course the page shows: its header ("1 of 3 items").

```gherkin
Then the progress of the course should be "1 of 3 items"
Then the progress of the course should be "0 of 3 items"
And the progress of the course should be "2 of 3 items"
And the progress of the course should be "3 of 3 items"
Then the progress of the course should be "1 of 1 items"
```

Pattern: `/^the progress of the course should be "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/learnpress-step-definitions/then-the-progress-of-the-course-should-be

### Then the item "What a scenario is" should be completed

The state of an item in the curriculum on the page: "completed", "passed", "failed", "in progress", "locked".

```gherkin
Then the item "What a scenario is" should be completed
Then the item "Basics quiz" should be passed
And the item "Steps and features" should be in progress
And the item "Basics quiz" should be failed
Then the item "What a scenario is" should be locked
```

Pattern: `/^the item "([^"]*)" should be (completed|passed|failed|in progress|locked)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/learnpress-step-definitions/then-the-item-should-be-completed

### When I go to my courses

Open the profile of the account logged in, on its courses (the plugin's "Profile" page, its "My Courses" tab).

```gherkin
When I go to my courses
Given I am on my courses
When I go to my courses
Given I am on my courses
When I go to my courses
```

Pattern: `/^(?:I go to|I am on) my courses$/`

Docs: https://webship.co/docs/webship-js/2.0.x/learnpress-step-definitions/when-i-go-to-my-courses

### When I open the "Quizzes" tab of my profile

Open a tab of the profile on the page, by its name: "My Courses", "Quizzes", "Orders", "Settings".

```gherkin
When I open the "Quizzes" tab of my profile
When I open the "My Courses" tab of my profile
And I open the "Orders" tab of my profile
And I open the "Quizzes" tab of my profile
When I open the "Orders" tab of my profile
```

Pattern: `/^I open the "([^"]*)" tab of my profile$/`

Docs: https://webship.co/docs/webship-js/2.0.x/learnpress-step-definitions/when-i-open-the-tab-of-my-profile

### Then my profile should count "Enrolled Course" as "1"

The profile counts the account's courses: "Enrolled Course", "Inprogress Course", "Finished Course", "Passed Course", "Failed Course".

```gherkin
Then my profile should count "Enrolled Course" as "1"
Then my profile should count "Inprogress Course" as "1"
And my profile should count "Finished Course" as "0"
And my profile should count "Passed Course" as "0"
And my profile should count "Failed Course" as "0"
```

Pattern: `/^my profile should count "([^"]*)" as "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/learnpress-step-definitions/then-my-profile-should-count-as

### Then my profile should list "Webship Testing Basics" with "0%"

The table of the profile's tab lists a course or a quiz, with a text in its row: a result ("50%", "Failed"), a total ("$0.00").

```gherkin
Then my profile should list "Webship Testing Basics" with "0%"
Then my profile should list "Basics quiz" with "Passed"
And my profile should list "Basics quiz" with "Failed"
And my profile should list "Webship Testing Basics" with "In Progress"
Then my profile should not list "Webship Advanced Testing"
```

Pattern: `/^my profile should( not)? list "([^"]*)"(?: with "([^"]*)")?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/learnpress-step-definitions/then-my-profile-should-list-with

### When I start the quiz "Basics quiz" of the course "Webship Testing Basics"

Start a quiz of a course ("Start"), as the account logged in.

```gherkin
When I start the quiz "Basics quiz" of the course "Webship Testing Basics"
And I start the quiz "Basics quiz" of the course "Webship Testing Basics"
When I start the quiz "Basics quiz" of the course "Webship Testing Basics"
And I start the quiz "Basics quiz" of the course "Webship Testing Basics"
When I start the quiz "Basics quiz" of the course "Webship Testing Basics"
```

Pattern: `/^I start the quiz "([^"]*)" of the course "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/learnpress-step-definitions/when-i-start-the-quiz-of-the-course

### When I answer "True" to "A feature holds scenarios."

Answer a question of the quiz on the page: one choice, or several ("Given", "When" and "Then"), by their words. A question on another page of the quiz is opened first.

```gherkin
When I answer "True" to "A feature holds scenarios."
When I answer "Given" to "Which keyword sets the scene of a scenario?"
When I answer "Given", "When" and "Then" to "Which words start a step?"
And I answer "False" to "A feature holds scenarios."
And I answer "When" to "Which keyword sets the scene of a scenario?"
```

Pattern: `/^I answer ((?:"[^"]*"(?:, | and )?)+) to "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/learnpress-step-definitions/when-i-answer-to

### When I finish the quiz

Finish the quiz on the page ("Finish Quiz"), answering the plugin's question ("Are you sure to submit the quiz?") yes, and wait for its result.

```gherkin
When I finish the quiz
And I finish the quiz
When I finish the quiz
And I finish the quiz
When I finish the quiz
```

Pattern: `/^I finish the quiz$/`

Docs: https://webship.co/docs/webship-js/2.0.x/learnpress-step-definitions/when-i-finish-the-quiz

### Then the quiz should be passed

The result of the quiz on the page is passed or failed.

```gherkin
Then the quiz should be passed
Then the quiz should be failed
And the quiz should be passed
And the quiz should be failed
Then the quiz should be passed
```

Pattern: `/^the quiz should be (passed|failed)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/learnpress-step-definitions/then-the-quiz-should-be-passed

### Then the quiz result should show "Points" as "3 / 3"

The result of the quiz shows a value for a label: "Points", "Questions", "Correct", "Wrong", "Skipped".

```gherkin
Then the quiz result should show "Points" as "3 / 3"
Then the quiz result should show "Correct" as "3"
And the quiz result should show "Wrong" as "1"
And the quiz result should show "Skipped" as "2"
And the quiz result should show "Questions" as "3"
```

Pattern: `/^the quiz result should show "([^"]*)" as "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/learnpress-step-definitions/then-the-quiz-result-should-show-as

### When I review the quiz

Review the answers of the finished quiz ("Review"), or go back to its result ("Result").

```gherkin
When I review the quiz
When I go back to the result of the quiz
And I review the quiz
And I go back to the result of the quiz
When I review the quiz
```

Pattern: `/^I (review the quiz|go back to the result of the quiz)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/learnpress-step-definitions/when-i-review-the-quiz

### Then the question "A feature holds scenarios." should show "True" as the right answer

In the review of the quiz, a question shows an answer as the right one, or as the one given (right or wrong).

```gherkin
Then the question "A feature holds scenarios." should show "True" as the right answer
Then the question "A feature holds scenarios." should show "False" as my answer
And the question "Which keyword sets the scene of a scenario?" should show "Given" as the right answer
And the question "Which keyword sets the scene of a scenario?" should show "Given" as my answer
Then the question "Which words start a step?" should show "Then" as the right answer
```

Pattern: `/^the question "([^"]*)" should show "([^"]*)" as (the right answer|my answer)$/`

Docs: https://webship.co/docs/webship-js/2.0.x/learnpress-step-definitions/then-the-question-should-show-as-the-right-answer

### When I retake the quiz

Retake the finished quiz ("Retake (2)"), answering the plugin's question ("Are you sure you want to retake the quiz?") yes: a new attempt starts, with no answer.

```gherkin
When I retake the quiz
And I retake the quiz
When I retake the quiz
And I retake the quiz
When I retake the quiz
```

Pattern: `/^I retake the quiz$/`

Docs: https://webship.co/docs/webship-js/2.0.x/learnpress-step-definitions/when-i-retake-the-quiz

### Then the quiz should offer "Retake (2)"

The quiz offers a button, by its words: "Start", "Finish Quiz", "Retake (2)", "Review".

```gherkin
Then the quiz should offer "Retake (2)"
Then the quiz should offer "Review"
And the quiz should offer "Retake (1)"
And the quiz should not offer "Retake (2)"
Then the quiz should offer "Start"
```

Pattern: `/^the quiz should( not)? offer "([^"]*)"$/`

Docs: https://webship.co/docs/webship-js/2.0.x/learnpress-step-definitions/then-the-quiz-should-offer

### Then the "Review courses" option should be on

An option of the settings screen on the page is on or off (a switch), or shows a choice (a select) or a value.

```gherkin
Then the "Review courses" option should be on
Then the "Auto start" option should be on
And the "Instructor registration" option should be off
And the "Single course layout" option should be "Modern"
Then the "Courses per page" option should be "8"
```

Pattern: `/^the "([^"]*)" option should be (?:(on|off)|"([^"]*)")$/`

Docs: https://webship.co/docs/webship-js/2.0.x/learnpress-step-definitions/then-the-option-should-be-on

### Then the administration should list the course "Webship Testing Basics" with "2 Sections 2 Lessons 1 Quiz"

The courses list of the administration lists a course, with a text in its row: its curriculum ("2 Sections 2 Lessons 1 Quiz"), its students, its price ("Free"), its status ("Pending").

```gherkin
Then the administration should list the course "Webship Testing Basics" with "2 Sections 2 Lessons 1 Quiz"
Then the administration should list the course "Webship Advanced Testing" with "Free"
And the administration should list the course "Webship test course" with "Pending"
And the administration should list the course "Webship Testing Basics" with "Instructor Test"
Then the administration should not list the course "Webship test course"
```

Pattern: `/^the administration should( not)? list the course "([^"]*)"(?: with "([^"]*)")?$/`

Docs: https://webship.co/docs/webship-js/2.0.x/learnpress-step-definitions/then-the-administration-should-list-the-course-with
