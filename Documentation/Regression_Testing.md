# Retesting and Regression Testing — ShopSure

## Retesting methodology
Retesting checks whether a specific previously failed test now passes after a defect fix.

1. Confirm the defect status is Ready for Retest and identify the build/version.
2. Re-read the original reproduction steps and expected result.
3. Recreate the original preconditions and data.
4. Execute the exact steps again.
5. Record actual result, evidence, date and tester.
6. Mark Pass if the issue no longer reproduces; otherwise mark Fail/Reopened and attach fresh evidence.
7. Do not close a defect solely because the developer says it is fixed.

## Regression testing methodology
Regression testing checks that a change has not broken existing behaviour elsewhere.

1. Identify changed component and impacted requirements.
2. Select related tests plus critical end-to-end flows.
3. Re-run cart calculation, checkout and order confirmation after cart/checkout changes.
4. Re-run navigation and persistence after state-management changes.
5. Record results and link any new defects.

## Suggested regression suite
- TC-011 catalogue renders.
- TC-012 category filter.
- TC-018 and TC-019 price sorting.
- TC-021 add to cart.
- TC-027 cart count.
- TC-028 subtotal.
- TC-029 persistence after reload.
- TC-041 checkout total.
- TC-042 mock order.
- TC-043 order ID.
- TC-044 order summary.
- TC-047 and TC-048 responsive UI.

## Retesting report template
| Field | Entry |
|---|---|
| Defect ID | |
| Build/version tested | |
| Original failed test case | |
| Retest date/tester | |
| Preconditions/data | |
| Steps repeated | |
| Expected result | |
| Actual result | |
| Retest status (Pass/Fail/Blocked) | |
| Evidence reference | |
| Notes / linked regression cases | |

## Example verification (illustrative only)
If a hypothetical defect says “cart subtotal does not update after decreasing quantity,” repeat the exact quantity decrease, compare the displayed subtotal with unit price × remaining quantity, then execute related tests for add, remove, cart count and checkout total. This is an example process, not a claim that the defect exists in ShopSure.
