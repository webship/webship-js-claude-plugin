# @webship-js/moodle-steps

> Source: @webship-js/moodle-steps 2.0.3 (npm, MIT), https://github.com/webship/moodle-steps. Generated 2027-01-01 by scripts/refresh-knowledge.sh.

## Contents

- When I search the site administration for "guest login button"
- Then the site administration search should find the setting "Guest login button"
- Then the setting "Guest login button" should be "Show"
- Then the category "Test courses" should list the course "Software Testing 101"
- When I create the course "Throwaway course" with the short name "THROW1" in the category "Test courses"
- When I delete the course "Throwaway course" from the category "Test courses"
- When I submit the text "Found a defect in the login form." for the assignment "Testing diary"
- Then the "Submission status" of the assignment "Testing diary" should be "Submitted for grading"
- When I remove my submission for the assignment "Testing diary"
- When I grade "student" with "85" for the assignment "Testing diary"
- When I clear the grade of "student" for the assignment "Testing diary"
- Then the "Needs grading" count of the assignment "Testing diary" should be "1"
- Then my grade for the assignment "Testing diary" should be "85.00 / 100.00"
- When I open the course "Software Testing 101"
- Then I should be on the course page
- Then I should see the enrolment options of the course
- Then the course sections should be:
- Then the section "Getting started" should list the activity "Testing diary"
- When I open the activity "Testing diary"
- Then the activity "Course handbook" should be marked as done
- Then the activity "Course handbook" should require "View"
- When I mark the activity "Class discussion" as done
- When I go to the "Participants" page of the course
- When I enrol "student2" in the course as "Student"
- When I unenrol "student2" from the course
- Then "student" should be enrolled in the course
- Then "student" should have the role "Student" in the course
- When I assign the role "Non-editing teacher" to "student" in the course
- When I remove the role "Non-editing teacher" from "student" in the course
- When I enrol myself in the course "Software Testing 101" with the key "TEST101-key"
- Then enrolling myself in the course "Software Testing 101" with the key "wrong-key" should be refused with "Incorrect enrolment key, please try again"
- When I unenrol myself from the course "Software Testing 101"
- When I post the discussion "A question about flaky tests" with the message "Why does a test pass here and fail in CI?" in the forum "Class discussion"
- When I reply "Wait on the page, not on the clock." to the discussion "A question about flaky tests" in the forum "Class discussion"
- Then the forum "Class discussion" should list the discussion "A question about flaky tests"
- Then the discussion "A question about flaky tests" in the forum "Class discussion" should have the reply "Wait on the page, not on the clock."
- When I delete the discussion "A question about flaky tests" from the forum "Class discussion"
- Then the grader report should show "85.00" for "student" in "Testing diary"
- Then my grade for "Testing diary" in the user report should be "85.00"
- When I send the message "Hello, when is the next quiz?" to "teacher"
- Then I should have the message "Hello, when is the next quiz?" from "student"
- When I delete my conversation with "teacher"
- Then I should have the notification "Welcome to Software Testing 101"
- When I mark all my notifications as read
- When I add the event "Study group" to my calendar
- Then my calendar should show the event "Study group"
- When I delete the event "Study group" from my calendar
- Then the upcoming events should list "Testing diary is due"
- Then I should see the error message "Your login info may be incorrect. Please try again."
- Then I should see the message "1 enrolled users"
- Then I should not see any error message
- When I wait for the page to be ready
- When I go to my dashboard
- When I go to my courses
- Then my courses should list "Software Testing 101"
- Then the course progress of "Software Testing 101" should be "0%"
- Then I should see the block "Timeline"
- Then the timeline should list "Testing diary"
- Then I should have access to "/course/management.php"
- Then the access to "/course/management.php" should be:
- When I start an attempt at the quiz "Basics quiz"
- When I answer "True" to the question "Testing can show that defects are present."
- When I submit the quiz attempt
- Then the "Grade" of the attempt should be "10.00 out of 10.00 (100%)"
- Then the question "Testing can show that defects are present." should be marked "Correct"
- Then my highest grade at the quiz "Basics quiz" should be "10.00 / 10.00"
- When I delete the attempts of "student" at the quiz "Basics quiz"
- Given I am a logged in user with the "student" user
- When I log in as "student" with the login form
- When I log in with the username "student" and the password "wrong-password"
- When I log in as a guest
- When I log out
- Then I should be logged in
- Then I should be logged in as "student"
- Then I should be logged in as a guest
- Then I should see the login form

Cucumber step definitions for learning sites on Moodle, a plugin for webship-js (Playwright and Cucumber): the session and the guest login, the dashboard and My courses, the course page with its sections, activities and completion, enrolment by the teacher and self enrolment with a key, the assignment (submit, grade), the quiz (attempt, submit, review), the forum (post, reply), the gradebook, the participants and their roles, the calendar, messages and notifications, and the site administration search and course management, waiting on the site's own signal for its pending JavaScript.

- Install: `npm install --save-dev @webship-js/moodle-steps`
- npm: https://www.npmjs.com/package/@webship-js/moodle-steps
- Source: https://github.com/webship/moodle-steps
- Docs: https://webship.co/docs/webship-js/2.0.x
- Load it: add `'node_modules/@webship-js/moodle-steps/tests/step-definitions/*.steps.js'` to `require` in cucumber.js, after the webship-js steps (the pack's README has the details).

## Steps (76)

### When I search the site administration for "guest login button"

Search the site administration, the way an administrator does: the search box of the site administration, the words, then Enter. The browser ends on the search results.

```gherkin
When I search the site administration for "guest login button"
When we search the site administration for "password policy"
And I search the site administration for "enable completion"
Given I search the site administration for "guest login button"
When we search the site administration for "messaging"
```

Pattern: `/^(I |we )*search the site administration for "([^"]*)"$/`

### Then the site administration search should find the setting "Guest login button"

Assert that the search results of the site administration show, or do not show, a setting by its label (or its short name).

```gherkin
Then the site administration search should find the setting "Guest login button"
Then the site administration search should not find the setting "Guest login button"
And the site administration search should find the setting "guestloginbutton"
Then the site administration search should find the setting "Password policy"
But the site administration search should not find the setting "Password policy"
```

Pattern: `/^the site administration search should( not)* find the setting "([^"]*)"$/`

### Then the setting "Guest login button" should be "Show"

Assert the value a setting of the page holds (the search results or a settings page): the chosen option of a list, "Yes" or "No" for a tick box, the text of a field.

```gherkin
Then the setting "Guest login button" should be "Show"
Then the setting "guestloginbutton" should be "Show"
And the setting "Enable completion tracking" should be "Yes"
Then the setting "Guest login button" should be "Hide"
And the setting "Password policy" should be "Yes"
```

Pattern: `/^the setting "([^"]*)" should be "([^"]*)"$/`

### Then the category "Test courses" should list the course "Software Testing 101"

Assert that a category of course management lists, or does not list, a course by its full name.

```gherkin
Then the category "Test courses" should list the course "Software Testing 101"
Then the category "Test courses" should not list the course "Throwaway course"
And the category "Test courses" should list the course "Throwaway course"
Then the category "Category 1" should not list the course "Software Testing 101"
But the category "Test courses" should not list the course "Throwaway course"
```

Pattern: `/^the category "([^"]*)" should( not)* list the course "([^"]*)"$/`

### When I create the course "Throwaway course" with the short name "THROW1" in the category "Test courses"

Create a course in a category, the way an administrator does: course management, the category, "Create new course", the full name and the short name, then "Save and return". The step waits for the category to list it.

```gherkin
When I create the course "Throwaway course" with the short name "THROW1" in the category "Test courses"
When we create the course "Second throwaway course" with the short name "THROW2" in the category "Test courses"
And I create the course "Throwaway course" with the short name "THROW1" in the category "Test courses"
Given I create the course "Throwaway course" with the short name "THROW1" in the category "Category 1"
When we create the course "Throwaway course" with the short name "THROW1" in the category "Test courses"
```

Pattern: `/^(I |we )*create the course "([^"]*)" with the short name "([^"]*)" in the category "([^"]*)"$/`

### When I delete the course "Throwaway course" from the category "Test courses"

Delete a course of a category, the way an administrator does: course management, the category, the course's "Delete" icon, "Delete" to confirm, then "Continue" once the site says the course has been completely deleted.

```gherkin
When I delete the course "Throwaway course" from the category "Test courses"
When we delete the course "Second throwaway course" from the category "Test courses"
And I delete the course "Throwaway course" from the category "Test courses"
Then I delete the course "Throwaway course" from the category "Category 1"
Given we delete the course "Throwaway course" from the category "Test courses"
```

Pattern: `/^(I |we )*delete the course "([^"]*)" from the category "([^"]*)"$/`

### When I submit the text "Found a defect in the login form." for the assignment "Testing diary"

Submit online text to an assignment of the scenario's course, the way a student does: "Add submission" (or "Edit submission" when there is one), the text typed into the "Online text" editor, then "Save changes". The browser ends on the assignment's page.

```gherkin
When I submit the text "Found a defect in the login form." for the assignment "Testing diary"
When we submit the text "The search returns nothing for an empty query." for the assignment "Testing diary"
And I submit the text "A short entry." for the assignment "Testing diary"
Given I submit the text "Found a defect in the login form." for the assignment "Testing diary"
When we submit the text "A second entry." for the assignment "Testing diary"
```

Pattern: `/^(I |we )*submit the text "([^"]*)" for the assignment "([^"]*)"$/`

### Then the "Submission status" of the assignment "Testing diary" should be "Submitted for grading"

Assert a line of the "Submission status" table of an assignment of the scenario's course, as the student sees it ("Submission status", "Grading status", "Online text", …).

```gherkin
Then the "Submission status" of the assignment "Testing diary" should be "Submitted for grading"
Then the "Grading status" of the assignment "Testing diary" should be "Not graded"
And the "Submission status" of the assignment "Testing diary" should be "No submissions have been made yet"
Then the "Grading status" of the assignment "Testing diary" should be "Graded"
And the "Online text" of the assignment "Testing diary" should be "Found a defect in the login form."
```

Pattern: `/^the "([^"]*)" of the assignment "([^"]*)" should be "([^"]*)"$/`

### When I remove my submission for the assignment "Testing diary"

Remove the submission of the account in the browser from an assignment of the scenario's course, the way a student does: "Remove submission", then "Continue".

```gherkin
When I remove my submission for the assignment "Testing diary"
And I remove my submission for the assignment "Testing diary"
Then I remove my submission for the assignment "Testing diary"
Given I remove my submission for the assignment "Testing diary"
But I remove my submission for the assignment "Testing diary"
```

Pattern: `/^I remove my submission for the assignment "([^"]*)"$/`

### When I grade "student" with "85" for the assignment "Testing diary"

Grade a student's submission to an assignment of the scenario's course, the way a teacher does: "Submissions", the student's "Grade", the grade typed in "Grade out of …", the feedback typed in "Feedback comments" when the step gives one, then "Save changes". The step waits for the grader to confirm the save.

```gherkin
When I grade "student" with "85" for the assignment "Testing diary"
When we grade "student" with "85" for the assignment "Testing diary" with the feedback "Well found."
And I grade "student" with "70" for the assignment "Testing diary"
Given I grade "student" with "100" for the assignment "Testing diary" with the feedback "A clear entry."
When we grade "student" with "55" for the assignment "Testing diary"
```

Pattern: `/^(I |we )*grade "([^"]*)" with "([^"]*)" for the assignment "([^"]*)"(?: with the feedback "([^"]*)")?$/`

### When I clear the grade of "student" for the assignment "Testing diary"

Take a student's grade of an assignment of the scenario's course back, the way a teacher does: the grader, the "Grade out of …" field emptied, then "Save changes".

```gherkin
When I clear the grade of "student" for the assignment "Testing diary"
When we clear the grade of "student" for the assignment "Testing diary"
And I clear the grade of "student" for the assignment "Testing diary"
Then I clear the grade of "student" for the assignment "Testing diary"
Given we clear the grade of "student" for the assignment "Testing diary"
```

Pattern: `/^(I |we )*clear the grade of "([^"]*)" for the assignment "([^"]*)"$/`

### Then the "Needs grading" count of the assignment "Testing diary" should be "1"

Assert a count of the "Grading summary" of an assignment of the scenario's course, as a teacher sees it ("Participants", "Submitted", "Needs grading").

```gherkin
Then the "Needs grading" count of the assignment "Testing diary" should be "1"
Then the "Submitted" count of the assignment "Testing diary" should be "0"
And the "Participants" count of the assignment "Testing diary" should be "1"
Then the "Needs grading" count of the assignment "Testing diary" should be "0"
And the "Submitted" count of the assignment "Testing diary" should be "1"
```

Pattern: `/^the "([^"]*)" count of the assignment "([^"]*)" should be "([^"]*)"$/`

### Then my grade for the assignment "Testing diary" should be "85.00 / 100.00"

Assert the grade and the feedback a student sees on an assignment of the scenario's course: the "Feedback" part of the assignment page ("Grade" holds, for example, "85.00 / 100.00").

```gherkin
Then my grade for the assignment "Testing diary" should be "85.00 / 100.00"
And my grade for the assignment "Testing diary" should be "70.00 / 100.00"
Then my grade for the assignment "Testing diary" should be "100.00 / 100.00"
But my grade for the assignment "Testing diary" should be "85.00 / 100.00"
Then my grade for the assignment "Testing diary" should be "55.00 / 100.00"
```

Pattern: `/^my grade for the assignment "([^"]*)" should be "([^"]*)"$/`

### When I open the course "Software Testing 101"

Open a course by its full name (or its short name), the way a person finds it: the course search of the site, then the course page. An account that is not enrolled lands where the site sends it (the enrolment options of the course). The course is the scenario's course from then on: the steps that say "the course" act on it.

```gherkin
When I open the course "Software Testing 101"
When we open the course "Software Testing 101"
Given I open the course "TEST101"
And I open the course "Software Testing 101"
When we open the course "TEST101"
```

Pattern: `/^(I |we )*open the course "([^"]*)"$/`

### Then I should be on the course page

Assert that the browser shows the page of the scenario's course, or does not (an account without access is sent elsewhere).

```gherkin
Then I should be on the course page
Then I should not be on the course page
And we should be on the course page
Then we should not be on the course page
But I should be on the course page
```

Pattern: `/^(I |we )*should( not)* be on the course page$/`

### Then I should see the enrolment options of the course

Assert that the browser shows, or does not show, the enrolment options of the scenario's course: where the site sends an account (or a guest) that has no access to the course yet.

```gherkin
Then I should see the enrolment options of the course
Then I should not see the enrolment options of the course
And we should see the enrolment options of the course
Then we should not see the enrolment options of the course
But I should see the enrolment options of the course
```

Pattern: `/^(I |we )*should( not)* see the enrolment options of the course$/`

### Then the course sections should be:

Assert the sections of the course page, in order, by their names: the table holds one section name per row (the first one, "General", included).

```gherkin
Then the course sections should be:
And the course sections should be:
Then the course sections should be:
But the course sections should be:
Then the course sections should be:
```

Pattern: `/^the course sections should be:$/`

### Then the section "Getting started" should list the activity "Testing diary"

Assert that a section of the course page lists, or does not list, an activity (by the name the course page shows).

```gherkin
Then the section "Getting started" should list the activity "Testing diary"
Then the section "Practice" should not list the activity "Testing diary"
And the section "Practice" should list the activity "Basics quiz"
Then the section "General" should list the activity "Announcements"
But the section "Wrap-up" should not list the activity "Class discussion"
```

Pattern: `/^the section "([^"]*)" should( not)* list the activity "([^"]*)"$/`

### When I open the activity "Testing diary"

Open an activity of the scenario's course by its name, through its link on the course page.

```gherkin
When I open the activity "Testing diary"
When we open the activity "Basics quiz"
And I open the activity "Course handbook"
Given I open the activity "Class discussion"
When we open the activity "Announcements"
```

Pattern: `/^(I |we )*open the activity "([^"]*)"$/`

### Then the activity "Course handbook" should be marked as done

Assert the completion of an activity as the course page shows it to the account: "Done" for an activity whose conditions are met (or which the account marked as done), "To do" otherwise.

```gherkin
Then the activity "Course handbook" should be marked as done
Then the activity "Testing diary" should not be marked as done
And the activity "Class discussion" should be marked as done
Then the activity "Basics quiz" should not be marked as done
But the activity "Course handbook" should not be marked as done
```

Pattern: `/^the activity "([^"]*)" should( not)* be marked as done$/`

### Then the activity "Course handbook" should require "View"

Assert that an activity lists a completion condition, as the course page writes it ("View", "Make a submission", "Receive a grade").

```gherkin
Then the activity "Course handbook" should require "View"
Then the activity "Testing diary" should require "Make a submission"
And the activity "Basics quiz" should require "Receive a grade"
Then the activity "Testing diary" should require "Make a submission"
And the activity "Course handbook" should require "View"
```

Pattern: `/^the activity "([^"]*)" should require "([^"]*)"$/`

### When I mark the activity "Class discussion" as done

Mark an activity of the scenario's course as done, or as not done, the way a person does: its "Mark as done" button on the course page (a "Done" button undoes it). The step waits for the site to save it.

```gherkin
When I mark the activity "Class discussion" as done
When I mark the activity "Class discussion" as not done
And we mark the activity "Class discussion" as done
Then I mark the activity "Class discussion" as not done
Given we mark the activity "Class discussion" as done
```

Pattern: `/^(I |we )*mark the activity "([^"]*)" as( not)* done$/`

### When I go to the "Participants" page of the course

Open a page of the course menu of the scenario's course (the menu under its title: "Course", "Participants", "Grades", "Activities", and the items of its "More" menu).

```gherkin
When I go to the "Participants" page of the course
When we go to the "Grades" page of the course
And I go to the "Activities" page of the course
When I go to the "Course" page of the course
When we go to the "Participants" page of the course
```

Pattern: `/^(I |we )*go to the "([^"]*)" page of the course$/`

### When I enrol "student2" in the course as "Student"

Enrol an account of the users registry in the scenario's course with a role, the way a teacher does: the "Enrol users" button of the participants page, the account searched for in "Select users" (by its address), the role chosen in "Assign role", and "Enrol users". The step waits until the participants table lists the account.

```gherkin
When I enrol "student2" in the course as "Student"
When we enrol "student2" in the course as "Non-editing teacher"
And I enrol "student2" in the course as "Student"
Given I enrol "student2" in the course as "Student"
When we enrol "student2" in the course as "Student"
```

Pattern: `/^(I |we )*enrol "([^"]*)" in the course as "([^"]*)"$/`

### When I unenrol "student2" from the course

Unenrol a participant from the scenario's course, the way a teacher does: the "Unenrol" icon of the participant's row, then "Unenrol" in the dialog that asks to confirm. The step waits until the table no longer lists the account.

```gherkin
When I unenrol "student2" from the course
When we unenrol "student2" from the course
And I unenrol "student2" from the course
Then I unenrol "student2" from the course
Given we unenrol "student2" from the course
```

Pattern: `/^(I |we )*unenrol "([^"]*)" from the course$/`

### Then "student" should be enrolled in the course

Assert that an account of the users registry is, or is not, a participant of the scenario's course: the participants page lists it (by its full name or its address).

```gherkin
Then "student" should be enrolled in the course
Then "student2" should not be enrolled in the course
And "teacher" should be enrolled in the course
Then "student2" should be enrolled in the course
But "manager" should not be enrolled in the course
```

Pattern: `/^"([^"]*)" should( not)* be enrolled in the course$/`

### Then "student" should have the role "Student" in the course

Assert that a participant of the scenario's course has, or does not have, a role there, as the "Roles" column of the participants page lists it.

```gherkin
Then "student" should have the role "Student" in the course
Then "student" should not have the role "Non-editing teacher" in the course
And "teacher" should have the role "Teacher" in the course
Then "student" should have the role "Non-editing teacher" in the course
But "teacher" should not have the role "Student" in the course
```

Pattern: `/^"([^"]*)" should( not)* have the role "([^"]*)" in the course$/`

### When I assign the role "Non-editing teacher" to "student" in the course

Give a participant of the scenario's course a role there, the way a teacher does: the pencil of the "Roles" column of its row, the role chosen in the list, then "Save changes".

```gherkin
When I assign the role "Non-editing teacher" to "student" in the course
When we assign the role "Non-editing teacher" to "student" in the course
And I assign the role "Student" to "student2" in the course
Given I assign the role "Non-editing teacher" to "student" in the course
When we assign the role "Student" to "student" in the course
```

Pattern: `/^(I |we )*assign the role "([^"]*)" to "([^"]*)" in the course$/`

### When I remove the role "Non-editing teacher" from "student" in the course

Take a role of a participant of the scenario's course away, the way a teacher does: the pencil of the "Roles" column, the role's badge pressed to remove it, then "Save changes".

```gherkin
When I remove the role "Non-editing teacher" from "student" in the course
When we remove the role "Non-editing teacher" from "student" in the course
And I remove the role "Non-editing teacher" from "student" in the course
Then I remove the role "Non-editing teacher" from "student" in the course
Given we remove the role "Non-editing teacher" from "student" in the course
```

Pattern: `/^(I |we )*remove the role "([^"]*)" from "([^"]*)" in the course$/`

### When I enrol myself in the course "Software Testing 101" with the key "TEST101-key"

Enrol the account in the browser in a course, the way a student does: the course's enrolment options, "Enrol me" and the enrolment key. The step fails when the site refuses the key. The browser ends on the course page.

```gherkin
When I enrol myself in the course "Software Testing 101" with the key "TEST101-key"
Then I enrol myself in the course "Software Testing 101" with the key "TEST101-key"
And I enrol myself in the course "TEST101" with the key "TEST101-key"
Given I enrol myself in the course "Software Testing 101" with the key "TEST101-key"
When I enrol myself in the course "TEST101" with the key "TEST101-key"
```

Pattern: `/^I enrol myself in the course "([^"]*)" with the key "([^"]*)"$/`

### Then enrolling myself in the course "Software Testing 101" with the key "wrong-key" should be refused with "Incorrect enrolment key, please try again"

Assert that the site refuses to enrol the account in the browser in a course with a key: the dialog of the enrolment key stays, with the error it shows.

```gherkin
Then enrolling myself in the course "Software Testing 101" with the key "wrong-key" should be refused with "Incorrect enrolment key, please try again"
Then enrolling myself in the course "TEST101" with the key "nope" should be refused with "Incorrect enrolment key, please try again"
And enrolling myself in the course "Software Testing 101" with the key "" should be refused with "Incorrect enrolment key, please try again"
Then enrolling myself in the course "Software Testing 101" with the key "test101-key" should be refused with "Incorrect enrolment key, please try again"
But enrolling myself in the course "TEST101" with the key "wrong-key" should be refused with "Incorrect enrolment key"
```

Pattern: `/^enrolling myself in the course "([^"]*)" with the key "([^"]*)" should be refused with "([^"]*)"$/`

### When I unenrol myself from the course "Software Testing 101"

Leave a course the account in the browser enrolled itself in, the way a student does: the "More" menu of the course, "Unenrol me from this course", then "Continue".

```gherkin
When I unenrol myself from the course "Software Testing 101"
But I unenrol myself from the course "Software Testing 101"
And I unenrol myself from the course "TEST101"
Then I unenrol myself from the course "Software Testing 101"
Given I unenrol myself from the course "TEST101"
```

Pattern: `/^I unenrol myself from the course "([^"]*)"$/`

### When I post the discussion "A question about flaky tests" with the message "Why does a test pass here and fail in CI?" in the forum "Class discussion"

Post a new discussion topic in a forum of the scenario's course, the way a person does: "Add discussion topic", the subject, the message typed into its editor, then "Post to forum". The step waits for the forum to list it.

```gherkin
When I post the discussion "A question about flaky tests" with the message "Why does a test pass here and fail in CI?" in the forum "Class discussion"
When we post the discussion "Read the handbook first" with the message "It answers most questions." in the forum "Class discussion"
And I post the discussion "Study group" with the message "Who joins on Friday?" in the forum "Class discussion"
Given I post the discussion "A question about flaky tests" with the message "Why?" in the forum "Class discussion"
When we post the discussion "Welcome" with the message "Hello, everybody." in the forum "Announcements"
```

Pattern: `/^(I |we )*post the discussion "([^"]*)" with the message "([^"]*)" in the forum "([^"]*)"$/`

### When I reply "Wait on the page, not on the clock." to the discussion "A question about flaky tests" in the forum "Class discussion"

Reply to a discussion of a forum of the scenario's course, the way a person does: the discussion page, "Reply" on its first post, the reply typed in place, then "Post to forum". The step waits for the discussion to show it.

```gherkin
When I reply "Wait on the page, not on the clock." to the discussion "A question about flaky tests" in the forum "Class discussion"
When we reply "Thank you." to the discussion "Read the handbook first" in the forum "Class discussion"
And I reply "I join." to the discussion "Study group" in the forum "Class discussion"
Given I reply "Same here." to the discussion "A question about flaky tests" in the forum "Class discussion"
When we reply "Good point." to the discussion "Study group" in the forum "Class discussion"
```

Pattern: `/^(I |we )*reply "([^"]*)" to the discussion "([^"]*)" in the forum "([^"]*)"$/`

### Then the forum "Class discussion" should list the discussion "A question about flaky tests"

Assert that a forum of the scenario's course lists, or does not list, a discussion by its subject.

```gherkin
Then the forum "Class discussion" should list the discussion "A question about flaky tests"
Then the forum "Class discussion" should not list the discussion "A question about flaky tests"
And the forum "Class discussion" should list the discussion "Study group"
Then the forum "Announcements" should not list the discussion "Study group"
But the forum "Class discussion" should not list the discussion "Study group"
```

Pattern: `/^the forum "([^"]*)" should( not)* list the discussion "([^"]*)"$/`

### Then the discussion "A question about flaky tests" in the forum "Class discussion" should have the reply "Wait on the page, not on the clock."

Assert that a discussion of a forum of the scenario's course has, or does not have, a reply holding a text, from the account the step names (a handle of the users registry, or a full name) when it names one.

```gherkin
Then the discussion "A question about flaky tests" in the forum "Class discussion" should have the reply "Wait on the page, not on the clock."
Then the discussion "A question about flaky tests" in the forum "Class discussion" should not have the reply "Wait on the clock."
And the discussion "Study group" in the forum "Class discussion" should have the reply "I join." from "student"
Then the discussion "A question about flaky tests" in the forum "Class discussion" should have the reply "Wait on the page, not on the clock." from "teacher"
But the discussion "Study group" in the forum "Class discussion" should not have the reply "I join." from "teacher"
```

Pattern: `/^the discussion "([^"]*)" in the forum "([^"]*)" should( not)* have the reply "([^"]*)"(?: from "([^"]*)")?$/`

### When I delete the discussion "A question about flaky tests" from the forum "Class discussion"

Delete a discussion of a forum of the scenario's course with its replies, the way a teacher does: the discussion page, "Delete" on its first post, then "Continue". The step fails with the site's own words when it refuses (a student cannot delete a post once anybody replied to it).

```gherkin
When I delete the discussion "A question about flaky tests" from the forum "Class discussion"
When we delete the discussion "Study group" from the forum "Class discussion"
And I delete the discussion "Read the handbook first" from the forum "Class discussion"
Then I delete the discussion "A question about flaky tests" from the forum "Class discussion"
Given we delete the discussion "Welcome" from the forum "Announcements"
```

Pattern: `/^(I |we )*delete the discussion "([^"]*)" from the forum "([^"]*)"$/`

### Then the grader report should show "85.00" for "student" in "Testing diary"

Assert the grade a student has for a grade item (an activity, or "Course total") in the grader report of the scenario's course ("-" for no grade). The student is a handle of the users registry, matched by its full name or its address.

```gherkin
Then the grader report should show "85.00" for "student" in "Testing diary"
Then the grader report should show "-" for "student" in "Basics quiz"
And the grader report should show "85.00" for "student" in "Course total"
Then the grader report should show "-" for "student" in "Testing diary"
And the grader report should show "10.00" for "student" in "Basics quiz"
```

Pattern: `/^the grader report should show "([^"]*)" for "([^"]*)" in "([^"]*)"$/`

### Then my grade for "Testing diary" in the user report should be "85.00"

Assert the grade the account in the browser has for a grade item (an activity, or "Course total") in its user report of the scenario's course ("-" for no grade).

```gherkin
Then my grade for "Testing diary" in the user report should be "85.00"
Then my grade for "Basics quiz" in the user report should be "-"
And my grade for "Course total" in the user report should be "85.00"
Then my grade for "Testing diary" in the user report should be "-"
And my grade for "Basics quiz" in the user report should be "10.00"
```

Pattern: `/^my grade for "([^"]*)" in the user report should be "([^"]*)"$/`

### When I send the message "Hello, when is the next quiz?" to "teacher"

Send a message to an account of the users registry (or a person named by full name), the way a person does: the messaging drawer, its search, the person, the message typed in "Write a message...", then "Send message". The step waits until the conversation shows the message as sent.

```gherkin
When I send the message "Hello, when is the next quiz?" to "teacher"
When we send the message "The quiz opens on Monday." to "student"
And I send the message "Thank you." to "teacher"
Given I send the message "Hello, when is the next quiz?" to "teacher"
When we send the message "See you in class." to "student"
```

Pattern: `/^(I |we )*send the message "([^"]*)" to "([^"]*)"$/`

### Then I should have the message "Hello, when is the next quiz?" from "student"

Assert that the account in the browser has, or does not have, a message holding a text from an account of the users registry (or a person named by full name): the conversation with that person in the messaging drawer.

```gherkin
Then I should have the message "Hello, when is the next quiz?" from "student"
Then I should not have the message "Hello, when is the next quiz?" from "student"
And we should have the message "The quiz opens on Monday." from "teacher"
Then I should have the message "Thank you." from "student"
But we should not have the message "See you in class." from "teacher"
```

Pattern: `/^(I |we )*should( not)* have the message "([^"]*)" from "([^"]*)"$/`

### When I delete my conversation with "teacher"

Delete the conversation of the account in the browser with an account of the users registry (or a person named by full name): the conversation in the messaging drawer, its menu, "Delete conversation", then "Delete". The other person keeps their copy.

```gherkin
When I delete my conversation with "teacher"
And I delete my conversation with "student"
Then I delete my conversation with "teacher"
Given I delete my conversation with "student"
But I delete my conversation with "teacher"
```

Pattern: `/^I delete my conversation with "([^"]*)"$/`

### Then I should have the notification "Welcome to Software Testing 101"

Assert that the notifications menu (the bell) of the account in the browser holds, or does not hold, a notification starting with a text; "new" asks for an unread one.

```gherkin
Then I should have the notification "Welcome to Software Testing 101"
Then I should have the new notification "Assignment submission confirmation - Testing diary"
And I should not have the notification "Teacher User has given feedback for assignment Testing diary"
Then we should have the notification "Welcome to Software Testing 101"
But we should not have the new notification "Welcome to Software Testing 101"
```

Pattern: `/^(I |we )*should( not)* have the( new)* notification "([^"]*)"$/`

### When I mark all my notifications as read

Mark every notification of the account in the browser as read, the way a person does: the notifications menu (the bell), then its "Mark all as read" button. A scenario that checks for a new notification marks them read afterwards, so the next run checks a new one again.

```gherkin
When I mark all my notifications as read
And I mark all my notifications as read
Then I mark all my notifications as read
Given I mark all my notifications as read
But I mark all my notifications as read
```

Pattern: `/^I mark all my notifications as read$/`

### When I add the event "Study group" to my calendar

Add an event to the calendar of the account in the browser, the way a person does: the month view of the calendar, "New event", the title (the date stays today), then "Save". The step waits for the month to show it.

```gherkin
When I add the event "Study group" to my calendar
And I add the event "Revision session" to my calendar
Given I add the event "Study group" to my calendar
Then I add the event "Office hours" to my calendar
But I add the event "Study group" to my calendar
```

Pattern: `/^I add the event "([^"]*)" to my calendar$/`

### Then my calendar should show the event "Study group"

Assert that the month view of the calendar of the account in the browser shows, or does not show, an event by its title ("Testing diary is due" for the due date of an assignment).

```gherkin
Then my calendar should show the event "Study group"
Then my calendar should not show the event "Study group"
And my calendar should show the event "Office hours"
But my calendar should not show the event "Revision session"
Then my calendar should show the event "Study group"
```

Pattern: `/^my calendar should( not)* show the event "([^"]*)"$/`

### When I delete the event "Study group" from my calendar

Delete an event of the calendar of the account in the browser, the way a person does: the event in the month view, "Delete" in its summary, then "Delete event" to confirm.

```gherkin
When I delete the event "Study group" from my calendar
And I delete the event "Revision session" from my calendar
Then I delete the event "Study group" from my calendar
Given I delete the event "Office hours" from my calendar
But I delete the event "Study group" from my calendar
```

Pattern: `/^I delete the event "([^"]*)" from my calendar$/`

### Then the upcoming events should list "Testing diary is due"

Assert that the upcoming events of the calendar of the account in the browser list, or do not list, an event by its title (whatever month it falls in).

```gherkin
Then the upcoming events should list "Testing diary is due"
Then the upcoming events should not list "Study group"
And the upcoming events should list "Testing diary is due"
But the upcoming events should not list "Testing diary is due"
Then the upcoming events should list "Office hours"
```

Pattern: `/^the upcoming events should( not)* list "([^"]*)"$/`

### Then I should see the error message "Your login info may be incorrect. Please try again."

Assert that the page shows, or does not show, a message of a kind: an alert box of the page (the notifications at its top, the error box of an error page, an alert of a dialog), an error under a field of a form, or a toast the page showed (a toast closes by itself; the step reads it after it did). A box that lists several lines is read line by line; a line matches when it starts with the text.

```gherkin
Then I should see the error message "Your login info may be incorrect. Please try again."
Then I should see the success message "Post added."
And I should see the information message "There are no discussion topics yet in this forum."
Then we should not see the error message "Access denied"
Then I should see the warning message "Guests cannot access this course. Please log in."
```

Pattern: `/^(I |we )*should( not)* see the (error|success|warning|information) message "([^"]*)"$/`

### Then I should see the message "1 enrolled users"

Assert that the page shows, or does not show, a message of any kind (see the step above): an alert box, an error under a field, or a toast.

```gherkin
Then I should see the message "1 enrolled users"
Then I should not see the message "Discussion deleted"
And I should see the message "The changes to the grade and feedback were saved"
Then we should see the message "Class discussion marked as done."
But we should not see the message "Access denied"
```

Pattern: `/^(I |we )*should( not)* see the message "([^"]*)"$/`

### Then I should not see any error message

Assert that the page shows no error message at all: no red alert box, no error under a field, no error toast.

```gherkin
Then I should not see any error message
Then we should not see any error message
And I should not see any error message
But I should not see any error message
Then I should not see any error message
```

Pattern: `/^(I |we )*should not see any error message$/`

### When I wait for the page to be ready

Wait until the page has finished its own work: the document is loaded, the site's list of pending JavaScript is empty, its module loader loads no module and every part of the page built with React is mounted. The steps of this pack wait like this after every action; the step is for a project's own steps that act on a page without waiting.

```gherkin
When I wait for the page to be ready
And we wait for the page to be ready
Then I wait for the page to be ready
Given I wait for the page to be ready
When we wait for the page to be ready
```

Pattern: `/^(I |we )*wait for the page to be ready$/`

### When I go to my dashboard

Open the Dashboard of the account that is logged in.

```gherkin
When I go to my dashboard
Given I go to my dashboard
And I go to my dashboard
Then I go to my dashboard
But I go to my dashboard
```

Pattern: `/^I go to my dashboard$/`

### When I go to my courses

Open the page that lists the courses of the account: My courses, or, on a site where My courses is turned off (a new site of the 5.x line), the Dashboard it sends the browser to, where the "Course overview" block lists them.

```gherkin
When I go to my courses
Given I go to my courses
And I go to my courses
Then I go to my courses
But I go to my courses
```

Pattern: `/^I go to my courses$/`

### Then my courses should list "Software Testing 101"

Assert that the "Course overview" block (My courses, or the Dashboard of a site without My courses) lists, or does not list, a course. The step opens My courses when the page has no such block.

```gherkin
Then my courses should list "Software Testing 101"
Then my courses should not list "Software Testing 101"
And my courses should list "Software Testing 101"
But my courses should not list "Software Testing 101"
Then my courses should list "Software Testing 101"
```

Pattern: `/^my courses should( not)* list "([^"]*)"$/`

### Then the course progress of "Software Testing 101" should be "0%"

Assert the progress the "Course overview" block shows for a course (the share of the activities with completion the account has completed).

```gherkin
Then the course progress of "Software Testing 101" should be "0%"
Then the course progress of "Software Testing 101" should be "25%"
And the course progress of "Software Testing 101" should be "0%"
Then the course progress of "Software Testing 101" should be "100%"
But the course progress of "Software Testing 101" should be "0%"
```

Pattern: `/^the course progress of "([^"]*)" should be "([^"]*)"$/`

### Then I should see the block "Timeline"

Assert that the page shows, or does not show, a block, by its title ("Course overview", "Timeline", "Calendar").

```gherkin
Then I should see the block "Timeline"
Then I should not see the block "Calendar"
And I should see the block "Course overview"
Then we should see the block "Timeline"
But we should not see the block "Online users"
```

Pattern: `/^(I |we )*should( not)* see the block "([^"]*)"$/`

### Then the timeline should list "Testing diary"

Assert that the "Timeline" block of the Dashboard lists, or does not list, an activity with something to do (an assignment due, a quiz to take).

```gherkin
Then the timeline should list "Testing diary"
Then the timeline should not list "Testing diary"
And the timeline should list "Testing diary"
But the timeline should not list "Basics quiz"
Then the timeline should list "Testing diary"
```

Pattern: `/^the timeline should( not)* list "([^"]*)"$/`

### Then I should have access to "/course/management.php"

Open a page and assert that the account in the browser may, or may not, open it. Allowed: the browser stays on the page and it shows no error box. Not allowed: the site shows its error box (for example "Access denied"), sends the browser to another page, or sends a visitor to the login form.

```gherkin
Then I should have access to "/course/management.php"
Then I should not have access to "/admin/search.php"
And we should have access to "/user/index.php?id=2"
Then I should not have access to "/course/management.php"
But we should not have access to "/admin/search.php"
```

Pattern: `/^(I |we )*should( not)* have access to "([^"]*)"$/`

### Then the access to "/course/management.php" should be:

Assert who may open a page, row by row: an account of the users registry (by its handle), or "visitor" for a browser that is signed in as nobody, and what the site does with it: "allowed" (the page opens), "denied" (the site refuses it, or turns the account away) or "login" (a visitor is sent to the login form). Every row is checked, and the failure lists every row that differs.

```gherkin
Then the access to "/course/management.php" should be:
Then the access to "/admin/search.php" should be:
And the access to "/my/" should be:
Then the access to "/user/index.php?id=2" should be:
And the access to "/course/management.php" should be:
```

Pattern: `/^the access to "([^"]*)" should be:$/`

### When I start an attempt at the quiz "Basics quiz"

Start an attempt at a quiz of the scenario's course, the way a student does: the quiz page, then "Attempt quiz" ("Re-attempt quiz" after an earlier one, "Continue your attempt" for one in progress). The browser ends on the first page of questions.

```gherkin
When I start an attempt at the quiz "Basics quiz"
When we start an attempt at the quiz "Basics quiz"
And I start an attempt at the quiz "Basics quiz"
Given I start an attempt at the quiz "Basics quiz"
When we start an attempt at the quiz "Basics quiz"
```

Pattern: `/^(I |we )*start an attempt at the quiz "([^"]*)"$/`

### When I answer "True" to the question "Testing can show that defects are present."

Answer a question of the attempt on screen, the way a student does: the choice whose label is the answer (true or false, multiple choice), or the answer typed into its field (short answer, numerical). The question is named by its text (or the start of it), or by its number.

```gherkin
When I answer "True" to the question "Testing can show that defects are present."
When we answer "Unit test" to the question "Which test checks the smallest testable part"
And I answer "defect" to the question "In one word, what do testers call a flaw in the software?"
When I answer "False" to the question "1"
And we answer "bug" to the question "3"
```

Pattern: `/^(I |we )*answer "([^"]*)" to the question "([^"]*)"$/`

### When I submit the quiz attempt

Submit the attempt on screen, the way a student does: "Finish attempt ...", "Submit all and finish" on the summary, and "Submit all and finish" again in the dialog that asks to confirm. The browser ends on the review of the attempt.

```gherkin
When I submit the quiz attempt
When we submit the quiz attempt
And I submit the quiz attempt
Then I submit the quiz attempt
Given we submit the quiz attempt
```

Pattern: `/^(I |we )*submit the quiz attempt$/`

### Then the "Grade" of the attempt should be "10.00 out of 10.00 (100%)"

Assert a line of the review of the attempt on screen ("Status", "Marks", "Grade"), as the review writes it.

```gherkin
Then the "Grade" of the attempt should be "10.00 out of 10.00 (100%)"
Then the "Marks" of the attempt should be "3.00/3.00"
And the "Status" of the attempt should be "Finished"
Then the "Grade" of the attempt should be "0.00 out of 10.00 (0%)"
And the "Marks" of the attempt should be "2.00/3.00"
```

Pattern: `/^the "([^"]*)" of the attempt should be "([^"]*)"$/`

### Then the question "Testing can show that defects are present." should be marked "Correct"

Assert how the review of the attempt on screen marks a question: "Correct", "Incorrect", "Partially correct" (the state of the question).

```gherkin
Then the question "Testing can show that defects are present." should be marked "Correct"
Then the question "1" should be marked "Incorrect"
And the question "Which test checks the smallest testable part" should be marked "Correct"
Then the question "3" should be marked "Correct"
And the question "In one word" should be marked "Incorrect"
```

Pattern: `/^the question "([^"]*)" should be marked "([^"]*)"$/`

### Then my highest grade at the quiz "Basics quiz" should be "10.00 / 10.00"

Assert the highest grade a quiz of the scenario's course shows the student ("Highest grade: 10.00 / 10.00.").

```gherkin
Then my highest grade at the quiz "Basics quiz" should be "10.00 / 10.00"
And my highest grade at the quiz "Basics quiz" should be "0.00 / 10.00"
Then my highest grade at the quiz "Basics quiz" should be "6.67 / 10.00"
But my highest grade at the quiz "Basics quiz" should be "10.00 / 10.00"
Then my highest grade at the quiz "Basics quiz" should be "3.33 / 10.00"
```

Pattern: `/^my highest grade at the quiz "([^"]*)" should be "([^"]*)"$/`

### When I delete the attempts of "student" at the quiz "Basics quiz"

Delete the attempts of a student at a quiz of the scenario's course, the way a teacher does: the results of the quiz, the student's attempts selected, "Delete selected attempts", then "Yes".

```gherkin
When I delete the attempts of "student" at the quiz "Basics quiz"
When we delete the attempts of "student" at the quiz "Basics quiz"
And I delete the attempts of "student" at the quiz "Basics quiz"
Then I delete the attempts of "student" at the quiz "Basics quiz"
Given we delete the attempts of "student" at the quiz "Basics quiz"
```

Pattern: `/^(I |we )*delete the attempts of "([^"]*)" at the quiz "([^"]*)"$/`

### Given I am a logged in user with the "student" user

Log in as an account of the users registry (`worldParameters.users` in cucumber.js), by its handle. An account that logged in earlier in the run takes its session over; otherwise the step logs in through the login form. The browser ends on the page the site shows after a login (the Dashboard).

```gherkin
Given I am a logged in user with the "student" user
Given we are a logged in user with the "teacher" user
Given I am a logged in user with "administrator"
And I am a logged in user with the "manager" user
Given we are a logged in user with the "student2" user
```

Pattern: `/^(I am |we are )*a logged in user with( the)* "([^"]*)"( user)*$/`

### When I log in as "student" with the login form

Log in through the login form as an account of the users registry, as a person does: a new session, never one taken over. For the scenarios that test the form itself; the step fails when the site refuses the login.

```gherkin
When I log in as "student" with the login form
When we log in as "teacher" with the login form
And I log in as "administrator" with the login form
When I log in as "manager" with the login form
When we log in as "student2" with the login form
```

Pattern: `/^(I |we )*log in as "([^"]*)" with the login form$/`

### When I log in with the username "student" and the password "wrong-password"

Send the login form with a user name (or an address) and a password. The step does not expect the login to succeed: assert the outcome with the next step (the error message of the login page, who is logged in).

```gherkin
When I log in with the username "student" and the password "wrong-password"
When we log in with the username "nobody" and the password "Whatever-123!"
When I log in with the username "student@example.com" and the password "wrong-password"
And I log in with the username "" and the password "wrong-password"
When we log in with the username "no-such-account" and the password "Nothing-at-all-1!"
```

Pattern: `/^(I |we )*log in with the username "([^"]*)" and the password "([^"]*)"$/`

### When I log in as a guest

Log in as a guest, as a person does: the "Log in as guest" button of the login page (shown when the site allows guest access).

```gherkin
When I log in as a guest
When we log in as a guest
And I log in as a guest
Given I log in as a guest
Then I log in as a guest
```

Pattern: `/^(I |we )*log in as a guest$/`

### When I log out

Log out as a person does: the user menu of the page, then its "Log out" item. The session ends on the server, so no later scenario takes it over.

```gherkin
When I log out
When we log out
And I log out
Then I log out
Given I log out
```

Pattern: `/^(I |we )*log out$/`

### Then I should be logged in

Assert that somebody is, or nobody is, logged in (a guest is nobody). The step opens the Dashboard and reads the user menu of the page.

```gherkin
Then I should be logged in
Then I should not be logged in
Then we should be logged in
And we should not be logged in
But I should not be logged in
```

Pattern: `/^(I |we )*should( not)* be logged in$/`

### Then I should be logged in as "student"

Assert who is logged in, by a handle of the users registry: the user menu names the account by its full name (`name` in the registry, else its user name).

```gherkin
Then I should be logged in as "student"
Then we should be logged in as "teacher"
And I should be logged in as "administrator"
Then I should be logged in as "manager"
And we should be logged in as "student2"
```

Pattern: `/^(I |we )*should be logged in as "([^"]*)"$/`

### Then I should be logged in as a guest

Assert that the browser uses, or does not use, guest access: the user menu of the page says "You are currently using guest access".

```gherkin
Then I should be logged in as a guest
Then I should not be logged in as a guest
And we should be logged in as a guest
Then we should not be logged in as a guest
But I should not be logged in as a guest
```

Pattern: `/^(I |we )*should( not)* be logged in as a guest$/`

### Then I should see the login form

Assert that the page shows, or does not show, the login form (a user name field, a password field and a button), for instance after a page that needs a session sent a visitor to it.

```gherkin
Then I should see the login form
Then I should not see the login form
And we should see the login form
Then we should not see the login form
But I should see the login form
```

Pattern: `/^(I |we )*should( not)* see the login form$/`
