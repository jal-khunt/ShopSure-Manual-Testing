# ShopSure — E-commerce Manual Testing Project

A beginner-friendly manual QA portfolio project containing a working demo storefront and a traceable QA documentation pack.

## Project overview
ShopSure is a client-side e-commerce demo built with HTML5, CSS3, vanilla JavaScript and LocalStorage. It supports demo registration/login, product browsing, search/filter/sort, cart management, checkout validation and mock order confirmation.

## Objectives
- Practise requirement analysis and SRS preparation.
- Build test plans, scenarios and detailed test cases.
- Apply positive/negative testing, Equivalence Partitioning, Boundary Value Analysis, decision tables and exploratory testing.
- Practise defect reporting, retesting, regression and execution summaries.
- Keep planned testing separate from actual execution evidence.

## Application features
- Demo account registration, login and logout.
- 12 sample products across four categories.
- Search, category filtering and price sorting.
- Add/remove products and change quantities.
- Cart count, subtotal and LocalStorage persistence.
- Checkout form validation and mock order confirmation.
- Responsive layout.

## Technology stack
HTML5 · CSS3 · Vanilla JavaScript · Browser LocalStorage · Excel workbooks (`.xlsx`) for QA records.

## Testing scope
Authentication, catalogue, cart, checkout, confirmation, navigation, UI responsiveness and local persistence. Real payments, backend/API, production security, load testing and shipping are excluded.

## Testing types and techniques
Functional, positive, negative, boundary, UI, smoke, exploratory, retesting and regression testing. Techniques: Equivalence Partitioning, Boundary Value Analysis and Decision Table Testing.

## Repository structure
- `Application/` — runnable web application.
- `Documentation/` — SRS, test plan, scenarios, cases, bug template, execution report, design techniques, regression guide and interview preparation.
- `Test_Evidence/` — folder for personally captured test evidence.
- `README.md` — project guide.

## How to run
1. Extract the ZIP.
2. Open `Application/index.html` in Chrome, Edge or Firefox.
3. No server, package installation or API key is required.
4. If offline, the imported Google Font may fall back to a system font; application logic remains local.

## How to execute test cases
1. Read `Documentation/SRS.md` and `Documentation/Test_Plan.md`.
2. Open `Documentation/Test_Cases.xlsx`.
3. Start with smoke tests, then execute by module.
4. Record actual result, status, date and evidence only after performing each case.
5. Log reproducible mismatches in `Bug_Report_Template.xlsx`.
6. Retest fixes and run the regression suite in `Regression_Testing.md`.

## Planned versus executed testing
**Important:** The test cases in this repository are test designs, not proof of execution. The initial status of every test case is `NOT EXECUTED`; execution metrics are blank/zero until you personally run the tests. No actual defects are claimed. Hypothetical examples in the bug-report guide are explicitly labelled illustrative.

## Limitations
- No backend, database, real authentication or payment processing.
- Demo passwords are stored as plain text in LocalStorage. Use fake credentials only.
- Browser LocalStorage is local to a browser profile and can be cleared.
- No production-grade security, accessibility, performance or cross-browser certification is claimed.

## Learning outcomes
Requirement traceability, test case design, input validation testing, calculation verification, state/persistence testing, defect communication and honest test reporting.
