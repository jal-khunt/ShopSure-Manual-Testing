# ShopSure — QA Interview Preparation

## A. Project explanation
**What is ShopSure?** A small client-side e-commerce storefront built to practise manual QA across account forms, product catalogue, cart, checkout and order confirmation.

**Why choose it?** It contains common user journeys and validation rules, so I can demonstrate requirement analysis, test design, execution records, defect reporting and regression thinking in one coherent project.

**My role:** I defined the scope and requirements, generated a simple HTML/CSS/JavaScript application, prepared the SRS and test plan, designed scenarios and test cases, and prepared defect/execution templates. I must personally execute the test cases before claiming completed manual testing.

**Testing objective:** Check whether the implemented behaviour matches documented requirements, including valid/invalid input, calculations, persistence, navigation and responsive layout.

**How test cases were prepared:** I mapped requirements to scenarios, then wrote preconditions, steps, test data and expected results. I used positive/negative testing, equivalence classes and boundary values.

**How defects are identified:** Execute a case, compare actual behaviour with expected behaviour, reproduce the mismatch and record environment, steps, impact and evidence.

**Techniques used:** Equivalence Partitioning, Boundary Value Analysis, positive/negative testing, decision tables and exploratory testing.

**Challenges:** Keeping requirement IDs, scenarios and cases traceable; selecting boundary data; separating planned tests from executed evidence; and remembering LocalStorage state between runs.

**Learning:** QA begins before execution. Clear requirements and reproducible test cases make results easier to discuss and defects easier to fix.

### 30-second introduction
“I created ShopSure, a small e-commerce demo, as a manual QA portfolio project. I documented its requirements, prepared a test plan, mapped scenarios to test cases and included positive, negative and boundary-value coverage for registration, catalogue, cart and checkout. I also prepared defect, execution and regression templates. I am now executing the cases and recording evidence, so I distinguish the test design work from results that have not yet been observed.”

### 2-minute project explanation
“ShopSure simulates a basic shopping journey: a visitor browses a catalogue, searches and filters products, adds items to a cart, changes quantities and completes a mock checkout. The app uses HTML, CSS, JavaScript and LocalStorage, so it runs locally without a backend or payment integration.

I started by defining functional requirements with IDs in the SRS. I then created a test plan that explains what is in scope, the environment, entry and exit criteria, risks and deliverables. From the requirements I created test scenarios and detailed test cases. For input validation I used equivalence partitioning and boundary value analysis. For example, the checkout phone rule requires exactly ten digits starting from 6 to 9, so I test valid and invalid classes and values just below and above the boundary.

The workbook includes preconditions, steps, test data, expected result, actual result and status. Since execution is not automatically proven by preparing the workbook, I leave cases Not Executed until I run them. I also prepared a defect report template and a regression suite. The main goal is to demonstrate a disciplined QA process rather than claim production testing experience.”

### 5-minute explanation outline
1. **Problem and scope (40 sec):** A small storefront gives practical user flows to test. Scope covers account forms, catalogue, cart, checkout and confirmation; no real payment/backend.
2. **Requirements (45 sec):** Explain FR IDs and validation/business rules, such as duplicate email, cart subtotal and phone format.
3. **Planning (45 sec):** Describe test plan scope, environment, entry/exit criteria and risks.
4. **Test design (75 sec):** Explain requirement → scenario → test case traceability. Give phone BVA example: 9, 10 and 11 digits; valid first digit 6–9.
5. **Execution and defects (60 sec):** Explain how to execute, record actual results, capture evidence and write reproducible bug reports. Be honest about what you have actually executed.
6. **Retest/regression and learning (35 sec):** Retest the fixed issue and run related flows to detect side effects.

## B. QA concepts in simple language
- **SDLC:** Software Development Life Cycle — the overall process of planning, building, testing, releasing and maintaining software.
- **STLC:** Software Testing Life Cycle — requirement analysis, test planning, test design, environment setup, execution, defect tracking and closure.
- **Verification vs Validation:** Verification asks “Are we building the product right?” by reviewing artefacts. Validation asks “Are we building the right product?” by evaluating the running product.
- **Manual Testing:** A tester executes checks without writing automation scripts, observes behaviour and records results.
- **Functional Testing:** Checks what the system does against requirements.
- **Smoke Testing:** A quick, broad check that critical functions work and the build is testable.
- **Sanity Testing:** A focused check that a specific change or area behaves reasonably after a small change.
- **Regression Testing:** Checks that changes have not broken existing features.
- **Integration Testing:** Checks interactions and data flow between modules or services.
- **UI Testing:** Checks layout, labels, controls, alignment, responsiveness and user interaction.
- **Black Box Testing:** Tests externally observable behaviour without relying on internal code structure.
- **White Box Testing:** Tests internal code paths, branches and logic with knowledge of implementation.
- **Test Scenario vs Test Case:** A scenario is a high-level condition/flow to test; a case is a specific set of steps, data and expected result.
- **Test Plan vs Test Strategy:** A test plan describes the testing for a particular project/release; a test strategy is the higher-level approach or principles used across projects.
- **Bug vs Defect vs Error:** Error is a human mistake; defect is a flaw in a work product; bug is a common term for a defect in software.
- **Severity vs Priority:** Severity is impact; priority is how urgently it should be fixed.
- **Defect Life Cycle:** The workflow a defect follows from reporting through assignment, fixing, retesting and closure.
- **Retesting:** Re-run the failed test to verify a specific fix.
- **Boundary Value Analysis:** Test values at and around the edges of allowed ranges.
- **Equivalence Partitioning:** Divide input into groups expected to behave similarly and test representatives.
- **Positive vs Negative Testing:** Positive testing uses valid inputs; negative testing checks invalid inputs and error handling.
- **Exploratory Testing:** Learn, design and execute tests at the same time, guided by observations and a charter.

## C. Fresher QA interview questions and answers
1. **What is software testing?** Evaluating software to find defects and provide information about quality and requirement conformance.
2. **Why is testing needed?** To reduce risk, find issues before release and build confidence that important user needs work.
3. **What is QA?** Quality Assurance focuses on improving processes to prevent defects; testing is one activity within quality work.
4. **What is QC?** Quality Control evaluates the product to identify defects; testing is a common QC activity.
5. **What is STLC?** The testing workflow from requirement analysis through planning, design, setup, execution, defect tracking and closure.
6. **What is a test case?** A documented set of preconditions, steps, data and expected results for a specific check.
7. **What makes a good test case?** Clear, reproducible, focused, traceable to a requirement and with an unambiguous expected result.
8. **What is a test scenario?** A high-level user flow or condition that needs testing.
9. **What is a test plan?** A document describing scope, approach, environment, resources, risks, criteria and deliverables.
10. **What is a test environment?** The hardware, software, browser, configuration and data used for testing.
11. **What is smoke testing?** A quick check of critical functions to decide whether a build is stable enough for deeper testing.
12. **What is sanity testing?** A narrow check of a changed area after a minor change or fix.
13. **What is regression testing?** Rechecking existing functionality after a change to detect side effects.
14. **What is retesting?** Re-executing the original failed test to verify that its specific defect was fixed.
15. **Can retesting and regression be done together?** Yes. Retest the fix first, then run relevant regression tests.
16. **What is severity?** The impact a defect has on functionality or users.
17. **What is priority?** The urgency/order in which a defect should be fixed.
18. **Give a high-severity example.** Checkout consistently fails for all customers, preventing order completion.
19. **Give a low-severity example.** A small alignment issue that does not block a task.
20. **What is a defect life cycle?** The statuses and handoffs from new defect to assignment, fix, retest and closure.
21. **What is BVA?** Testing values at the boundaries and just below/above them.
22. **What is EP?** Grouping inputs into valid/invalid classes and testing representative values.
23. **What is exploratory testing?** Simultaneously learning the product and designing/executing tests based on observations.
24. **What is black-box testing?** Testing inputs and outputs without needing to inspect internal code.
25. **What is positive testing?** Checking expected behaviour with valid data.
26. **What is negative testing?** Checking that invalid data or actions are handled correctly.
27. **What is a decision table?** A table mapping combinations of conditions to expected actions.
28. **What is traceability?** Linking requirements to scenarios and test cases so coverage can be checked.
29. **What is a test execution report?** A summary of actual case statuses, metrics, defects, risks and conclusion.
30. **What would you test first in ShopSure?** Smoke checks: load Shop, view products, add one product, open Cart and confirm count/subtotal, then try a valid checkout.
31. **How would you test the cart subtotal?** Add known products and quantities, calculate price × quantity manually and compare with displayed subtotal.
32. **How would you test phone validation?** Use valid and invalid equivalence classes and boundary lengths such as 9, 10 and 11 digits.
33. **What if actual result differs from expected?** Reproduce it, capture evidence, check environment/data, report a defect and link the failed case.
34. **What should a bug report contain?** Title, environment, preconditions, steps, expected/actual result, severity, priority, status and evidence.
35. **What is a blocker?** A condition preventing further testing, such as the app not loading or a required test environment being unavailable.
36. **What is the difference between functional and non-functional testing?** Functional testing checks features; non-functional testing checks qualities such as performance, usability, security and compatibility.
37. **What is usability testing?** Evaluating whether users can understand and complete tasks effectively and comfortably.
38. **What is compatibility testing?** Checking behaviour across browsers, operating systems, devices and configurations.
39. **What is the purpose of test data?** To provide controlled inputs that exercise expected and edge behaviour.
40. **What did you not test in ShopSure?** Real payments, backend APIs, production security, load and server-side persistence because those components are not implemented.

## D. Project viva — documents and cross-questions
**SRS:** Defines what the application should do and the constraints. Requirement IDs make requirements traceable.

**Test Plan:** Defines how the project will be tested, scope, environment, criteria, risks and deliverables.

**Test Scenarios:** High-level checks derived from requirements, covering positive, negative, boundary, UI, navigation and persistence conditions.

**Test Cases:** Detailed executable checks with preconditions, steps, test data, expected/actual results and status.

**Bug Report:** A reproducible record of a mismatch between expected and actual behaviour.

**Execution Report:** A truthful summary of executed cases and observed outcomes. Planned cases are not counted as pass.

**How to explain test case design:** “I first identified the requirement, wrote the user-level scenario, then selected data and steps. I added negative and boundary cases where the input rule had limits.”

**How to explain bug reporting:** “I record exact steps and environment so another person can reproduce the issue. I separate expected from actual behaviour and attach evidence.”

### Likely cross-questions
- **Did you test all 56 cases?** Answer with the exact count you personally executed. Do not say yes unless your workbook records the execution.
- **Why use LocalStorage?** It avoids backend setup and keeps the demo self-contained; it is not secure or suitable for real authentication.
- **Why no payment gateway?** Payment processing is outside the learning scope and would require secure integration and test credentials.
- **Can the user browse without logging in?** Yes. Authentication is a demonstration module and does not gate shopping.
- **How do you know expected results?** They are derived from the documented requirements and business rules.
- **What if a requirement is unclear?** Raise a clarification with the product owner/analyst before finalizing expected behaviour.
- **How do you decide severity?** Based on functional/user impact, frequency and availability of a workaround.
- **What is your strongest example?** Phone validation: define valid/invalid classes, test 9/10/11 digits and first-digit constraints, then compare observed behaviour with the requirement.
- **What would you improve?** Add backend APIs, secure authentication, automated smoke checks, accessibility and broader browser/device coverage.
- **Did you use Jira/Selenium/Postman?** No, unless separately learned and actually used. Explain the tools you genuinely used.
