# Test Design Techniques — ShopSure

## 1. Equivalence Partitioning (EP)
**Purpose:** Reduce the number of tests by grouping inputs expected to behave similarly. Test representative values from each group.

**ShopSure example — phone number:** valid class = exactly 10 digits beginning 6–9; invalid classes = fewer than 10 digits, more than 10 digits, non-numeric characters, or 10 digits beginning 0–5.

**Related cases:** TC-034, TC-035, TC-036, TC-037.

**Why useful:** It gives meaningful coverage without trying every possible phone number.

## 2. Boundary Value Analysis (BVA)
**Purpose:** Errors often occur at the edges of allowed ranges. Test the boundary and values immediately below/above it.

**ShopSure example — password minimum 8 characters:** test 7, 8 and 9 characters. For postal code length 6, test 5, 6 and 7 digits.

**Related cases:** TC-003, TC-006, TC-038, TC-039, TC-040, TC-055.

**Why useful:** It targets common validation defects efficiently.

## 3. Positive testing
**Purpose:** Verify that the system works when valid inputs and expected user actions are supplied.

**ShopSure example:** register with valid details, add products, enter valid delivery data and place a mock order.

**Related cases:** TC-001, TC-007, TC-021, TC-028, TC-042.

## 4. Negative testing
**Purpose:** Verify that invalid inputs or disallowed actions are rejected safely and clearly.

**ShopSure example:** duplicate registration, incorrect password, malformed email, invalid phone and checkout with an empty cart.

**Related cases:** TC-004, TC-008, TC-033, TC-034, TC-045.

## 5. Decision Table Testing
**Purpose:** Check combinations of conditions and the action expected for each combination.

**ShopSure example — mock order eligibility:**

| Cart has items? | Required fields valid? | Phone valid? | Expected outcome |
|---|---|---|---|
| No | Yes | Yes | Do not place order |
| Yes | No | Yes | Block submission |
| Yes | Yes | No | Show phone validation error |
| Yes | Yes | Yes | Create mock order and show confirmation |

**Related cases:** TC-032, TC-034, TC-042, TC-045.

**Why useful:** It ensures combinations of conditions are not overlooked.

## 6. Exploratory testing
**Purpose:** Learn the application while testing it; vary actions based on observations rather than following only scripted steps.

**ShopSure charter:** Add several products, change quantities, remove one, search/filter while cart contains items, reload, navigate between views, and compare cart count and subtotal after each action.

**Related cases:** TC-026, TC-027, TC-046, TC-051, TC-052.

**Why useful:** It can uncover unexpected state and usability problems that fixed test cases may miss.

## Mapping note
Test case IDs refer to the workbook `Test_Cases.xlsx`. Cases are planned until personally executed; technique examples do not imply results.
