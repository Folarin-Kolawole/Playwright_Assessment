# Playwright Automation Assessment

## 📌 Overview

This project contains automated end-to-end tests built with Playwright to validate authentication, product discovery, cart management, checkout, and order confirmation workflows.

The implementation follows best practices including:

* Page Object Model (POM)
* Environment-based configuration
* Reusable and maintainable test logic

---

## 🚀 Tech Stack

* Playwright (JavaScript)
* Node.js
* dotenv
* csv-parser (optional utility)

---

## 📂 Project Structure

```
playwright-assessment/
├── pages/          # Page Object Models
├── tests/          # Test specs
├── utils/          # Helpers (env, csv)
├── downloads/      # Downloaded files (if applicable)
├── .env            # Environment variables (not committed)
├── .env.example    # Sample env file
├── playwright.config.js
└── README.md
```

---

## ⚙️ Setup Instructions

### 1. Clone the repository

```bash
git clone <repo-url>
cd playwright-assessment
```

### 2. Install dependencies

```bash
npm install
```

### 3. Install Playwright browsers

```bash
npx playwright install
```

### 4. Setup environment variables

```bash
cp .env.example .env
```

Update `.env` with required values.

---

## ▶️ Running Tests

Run all tests:

```bash
npm test
```

Run specific test:

```bash
npx playwright test tests/checkout.spec.js
```

Run in headed mode:

```bash
npm run test:headed
```

View report:

```bash
npm run report
```

---

## 🧪 Test Coverage

### 🔐 Authentication

* User registration with dynamic data
* Successful login validation
* Negative scenarios (invalid login, duplicate registration, missing fields)

### 🛍️ Product Discovery

* Price filtering
* Category interaction (where applicable)
* Search functionality (case-sensitive behavior handled)
* Product selection via:

  * Product details page
  * Product listing page

### 🛒 Cart Management

* Add multiple items to cart
* Verify cart contents dynamically
* Remove specific item from cart
* Verify remaining items persist

### 💳 Checkout

* Payment form completion
* Country selection with autocomplete handling
* Order placement
* Success page validation

---

## 🧠 Key Design Decisions

### 1. Page Object Model (POM)

All UI interactions are encapsulated in page classes to improve readability, maintainability, and reuse.

### 2. Environment Configuration

Sensitive and dynamic test data (credentials, product names, payment details) are managed via `.env`.

### 3. Dynamic Product Handling

Products are selected dynamically using their names instead of relying on index-based locators.

### 4. Resilient Locators

Selectors were adjusted to:

* avoid brittle index-based locators
* handle inconsistent UI filtering/search behavior
* support case-insensitive matching where needed

### 5. Test Independence

Each spec file sets up its own required state to ensure independent execution.

---

## 📌 Observations

* Search functionality appears to be case-sensitive.
* Price filtering does not strictly exclude all out-of-range items.
* Country autocomplete requires user-like typing to trigger suggestions.

---

## 📈 Improvements (Optional)

* CI/CD integration (GitHub Actions)
* Retry strategy for flaky UI elements
* Enhanced reporting (Slack, Allure)
* Data-driven testing for multiple product combinations

---

## 👤 Author

Kolawole Akinfolarin
