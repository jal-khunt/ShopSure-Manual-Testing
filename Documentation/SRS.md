# ShopSure — Software Requirements Specification

## 1. Introduction
ShopSure is a small client-side e-commerce demonstration created as a manual QA portfolio project. It is intentionally limited to a browser-based storefront and mock order flow.

## 2. Project purpose
The purpose is to provide a realistic, controllable application against which a fresher can practise requirement analysis, test design, execution, defect reporting, retesting and regression testing.

## 3. Project scope
In scope: demo registration/login/logout, product catalogue, search, category filter, price sorting, cart operations, local persistence, checkout validation and mock order confirmation. Out of scope: real accounts, server-side APIs, payment processing, inventory management, shipping, email notifications and security hardening.

## 4. Application overview
The application uses HTML5, CSS3, vanilla JavaScript and browser LocalStorage. It runs locally by opening `Application/index.html` in a modern browser. Product data is hard-coded sample data.

## 5. Functional requirements

| ID | Module | Requirement |
|---|---|---|
| FR-01 | Authentication | The system shall allow a visitor to register using name, email and password. |
| FR-02 | Authentication | The system shall reject registration when a required field is missing or invalid. |
| FR-03 | Authentication | The system shall prevent registration with an email already registered. |
| FR-04 | Authentication | The system shall allow a registered user to sign in with matching credentials. |
| FR-05 | Authentication | The system shall display an error for invalid login credentials. |
| FR-06 | Authentication | The system shall allow a signed-in demo user to log out. |
| FR-07 | Catalogue | The system shall display at least 12 products with name, category, price and description. |
| FR-08 | Catalogue | The system shall filter products by category. |
| FR-09 | Catalogue | The system shall search products by product name, category or description. |
| FR-10 | Catalogue | The system shall sort products by price ascending or descending. |
| FR-11 | Catalogue | The system shall display a no-results message when no product matches. |
| FR-12 | Cart | The system shall add a product to the cart. |
| FR-13 | Cart | The system shall increase quantity when the same product is added again. |
| FR-14 | Cart | The system shall allow quantity to be increased or decreased. |
| FR-15 | Cart | The system shall remove an item when Remove is selected. |
| FR-16 | Cart | The system shall show the total quantity of cart units in the header. |
| FR-17 | Cart | The system shall calculate subtotal from product price multiplied by quantity. |
| FR-18 | Cart | The system shall retain cart contents after page reload using LocalStorage. |
| FR-19 | Cart | The system shall display an empty-cart state and prevent checkout when cart is empty. |
| FR-20 | Checkout | The system shall collect customer name, email, phone, address, city and postal code. |
| FR-21 | Checkout | The system shall validate required checkout fields and email format. |
| FR-22 | Checkout | The system shall accept only a 10-digit Indian mobile number beginning 6–9. |
| FR-23 | Checkout | The system shall accept only a six-digit postal code. |
| FR-24 | Checkout | The system shall calculate checkout total from cart contents. |
| FR-25 | Checkout | The system shall create a mock order without processing a real payment. |
| FR-26 | Confirmation | The system shall generate and display an order ID after mock order placement. |
| FR-27 | Confirmation | The system shall display purchased items and total on confirmation. |
| FR-28 | Navigation/UI | The system shall allow navigation between Shop, Account and Cart views. |
| FR-29 | UI | The system shall provide responsive layouts for desktop and mobile viewports. |

## 6. Non-functional requirements
- NFR-01 Usability: primary navigation and actions shall have clear labels.
- NFR-02 Responsiveness: layout shall adapt to desktop and mobile widths.
- NFR-03 Performance: local interactions should respond without a server round trip.
- NFR-04 Compatibility: target current Chromium-based browsers; other browsers require separate validation.
- NFR-05 Data persistence: cart and demo account data shall persist in LocalStorage on the same browser profile.
- NFR-06 Maintainability: application code shall remain readable and framework-free.

## 7. User roles
- Visitor: browse products, manage cart, register and place mock orders.
- Registered demo user: sign in and log out. Authentication does not gate catalogue or checkout.

## 8. Business rules
- Product prices are fixed INR sample values.
- Adding an existing product increments its quantity.
- Cart subtotal is the sum of price × quantity for each line.
- Decreasing quantity from one removes that line.
- A mock order can be placed only when cart contains at least one item.
- No real payment is collected.

## 9. Input validation rules
- Registration name: required, 2–60 characters.
- Registration email: required, browser email-format validation; duplicate email rejected.
- Password: required, 8–32 characters.
- Checkout name: required, 2–60 characters.
- Checkout email: required, browser email-format validation.
- Phone: exactly 10 digits, first digit 6–9.
- Address: required, minimum 5 characters, maximum 120 characters.
- City: required, minimum 2 characters.
- Postal code: exactly 6 digits.

## 10. Application workflows
1. Browse: Shop → search/filter/sort → add product.
2. Cart: Cart → adjust quantity/remove → proceed to checkout.
3. Checkout: enter delivery data → place demo order → confirmation.
4. Account: Account → register → sign in → log out.

## 11. Assumptions and limitations
- Browser LocalStorage is enabled and not cleared between test steps.
- The application is a QA demonstration, not a production commerce system.
- Passwords are stored in plain text in LocalStorage; never reuse real credentials.
- There is no backend, authorization enforcement, payment gateway, inventory check or server-side validation.
- Product icons are illustrative emoji rather than remotely hosted product photographs.
- UI and functional behaviour must be manually verified by the project owner; planned cases are not execution evidence.
