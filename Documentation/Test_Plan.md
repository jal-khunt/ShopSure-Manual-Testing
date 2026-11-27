# ShopSure — Test Plan

| Field | Value |
|---|---|
| Test Plan ID | TP-SHOP-001 |
| Version | 1.0 |
| Application | ShopSure |
| Test type | Manual functional, UI and usability checks |
| Prepared for | QA Intern portfolio demonstration |
| Status | Planned — execution pending |

## 1. Introduction
This plan defines the scope, approach, environment, entry/exit criteria and deliverables for manual testing of ShopSure.

## 2. Testing objectives
- Validate implemented behaviour against the SRS.
- Exercise positive, negative and boundary inputs.
- Check calculations, navigation, UI responsiveness and LocalStorage persistence.
- Record reproducible defects with clear expected and actual results.
- Retest fixes and run targeted regression checks.

## 3. Testing scope
**In scope:** registration/login/logout, catalogue display/search/filter/sort, cart add/update/remove/count/subtotal/persistence, checkout field validation, mock order and confirmation, responsive UI and navigation.

**Out of scope:** payment, real user security, API/database testing, load/performance, accessibility certification, cross-device network behaviour, email delivery, shipping and inventory.

## 4. Features to be tested
All functional requirements FR-01 through FR-29 in `SRS.md`.

## 5. Features not to be tested
Real payment transactions, production authentication/security, backend services, integrations and third-party services (none are implemented).

## 6. Testing approach
1. Review SRS and map requirements to scenarios and cases.
2. Perform smoke checks: page loads, navigation, catalogue visible, add-to-cart works.
3. Execute functional cases module by module.
4. Apply equivalence partitioning and boundary value analysis to validation fields.
5. Perform exploratory checks around cart state and navigation.
6. Log defects; retest fixes; execute relevant regression cases.
7. Complete the execution summary only with observed results.

## 7. Test environment
- OS: record actual OS/version at execution.
- Browser: Chrome/Chromium; record exact version.
- Viewports: desktop 1366×768, tablet 768×1024, mobile 390×844 (or closest available).
- App: local `Application/index.html`.
- Storage: browser LocalStorage enabled.
- Network: internet not required for application logic; Google Fonts import may fall back if offline.

## 8. Testing tools
Browser (Chrome/Firefox/Edge), browser DevTools (Console/Application/Responsive Design Mode), spreadsheet editor for test records, screenshot utility. No paid tools required.

## 9. Entry criteria
- Application files are available and load in target browser.
- SRS and test cases reviewed.
- Test environment and browser version recorded.
- Test data prepared; LocalStorage can be cleared/reset.

## 10. Exit criteria
- All in-scope test cases have an execution status.
- Critical/high severity defects are either fixed and retested or explicitly documented as open.
- Regression checks for changed areas are complete.
- Execution report reflects actual results; no planned case is represented as executed.

## 11. Risks and assumptions
- LocalStorage contamination can affect repeatability; clear it before clean runs.
- Browser-native validation messages vary by browser.
- No backend means persistence and authentication are client-side only.
- A browser or viewport difference may affect layout.
- Testers must not enter real personal data or passwords.

## 12. Test deliverables
SRS, test plan, test scenarios, test cases, test design techniques, defect template, test execution workbook, retesting/regression guide, evidence folder and final test summary.
