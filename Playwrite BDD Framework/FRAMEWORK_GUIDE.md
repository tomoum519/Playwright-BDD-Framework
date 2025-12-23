# Playwright BDD Test Automation Framework

## Table of Contents

1. [Project Overview](#project-overview)
2. [Folder Structure](#folder-structure)
3. [Setup on New Machine](#setup-on-new-machine)
4. [Running Tests in Specific Browser](#running-tests-in-specific-browser)
5. [NPM Scripts Reference](#npm-scripts-reference)
6. [Writing Tests](#writing-tests)
7. [Page Object Model](#page-object-model)
8. [Test Data Management](#test-data-management)
9. [Environment Configuration](#environment-configuration)
10. [Hooks](#hooks)
11. [Reports](#reports)
12. [Code Quality](#code-quality)
13. [Best Practices](#best-practices)

---

## Project Overview

This is an enterprise-ready test automation framework built with:

| Technology | Purpose |
|------------|---------|
| Playwright | Browser automation |
| playwright-bdd | BDD/Gherkin syntax support |
| TypeScript | Type-safe code |
| Faker.js | Dynamic test data generation |
| Allure | BDD-style reporting |
| ESLint + Prettier | Code quality |

---

## Folder Structure

```
project-root/
├── e2e/
│   ├── config/
│   │   └── environments.ts      # Environment configurations (dev/staging/prod)
│   ├── features/
│   │   └── *.feature            # Gherkin feature files
│   ├── fixtures/
│   │   └── testData.ts          # Static test data + Faker re-exports
│   ├── hooks/
│   │   └── hooks.ts             # Before/After hooks
│   ├── pages/
│   │   ├── BasePage.ts          # Base page with common methods
│   │   ├── LoginPage.ts         # Login page object
│   │   └── InventoryPage.ts     # Inventory page object
│   ├── steps/
│   │   └── *.steps.ts           # Step definitions
│   └── utils/
│       └── fakerHelper.ts       # Faker.js helper functions
├── playwright.config.ts         # Playwright configuration
├── tsconfig.json                # TypeScript configuration
├── eslint.config.js             # ESLint configuration
├── .prettierrc                  # Prettier configuration
└── package.json                 # NPM scripts and dependencies
```

---

## Setup on New Machine

### Prerequisites

| Requirement | Version | Purpose |
|-------------|---------|---------|
| Node.js | 18+ | JavaScript runtime |
| npm | 9+ | Package manager (comes with Node.js) |
| Java | 11+ | Required for Allure reports |
| Git | Any | Version control |

### Step-by-Step Installation

#### Step 1: Install Node.js

**macOS (using Homebrew):**
```bash
brew install node
```

**Windows:**
- Download from https://nodejs.org/
- Run installer and follow prompts
- Restart terminal after installation

**Verify installation:**
```bash
node --version    # Should show v18.x.x or higher
npm --version     # Should show 9.x.x or higher
```

#### Step 2: Install Java (for Allure Reports)

**macOS (using Homebrew):**
```bash
brew install openjdk

# Add to PATH
echo 'export PATH="/opt/homebrew/opt/openjdk/bin:$PATH"' >> ~/.zshrc
source ~/.zshrc
```

**Windows:**
- Download from https://www.oracle.com/java/technologies/downloads/
- Run installer
- Add to PATH via System Environment Variables

**Verify installation:**
```bash
java -version    # Should show java version "11.x.x" or higher
```

#### Step 3: Clone the Project

```bash
# Clone repository
git clone <repository-url>

# Navigate to project
cd <project-folder>
```

#### Step 4: Install Dependencies

```bash
# Install all npm packages
npm install
```

This installs:
- Playwright
- playwright-bdd
- TypeScript
- Faker.js
- Allure reporter
- ESLint & Prettier

#### Step 5: Install Playwright Browsers

```bash
# Install Chromium, Firefox, and WebKit browsers
npx playwright install
```

This downloads ~500MB of browser binaries.

#### Step 6: Verify Setup

```bash
# Run a quick test to verify everything works
npm run test:smoke
```

If tests pass, your setup is complete!

### Quick Setup (Copy-Paste)

**macOS:**
```bash
# Install all prerequisites and setup project
brew install node openjdk
echo 'export PATH="/opt/homebrew/opt/openjdk/bin:$PATH"' >> ~/.zshrc
source ~/.zshrc
git clone <repository-url>
cd <project-folder>
npm install
npx playwright install
npm run test:smoke
```

**Windows (PowerShell as Admin):**
```powershell
# Install Node.js first from https://nodejs.org/
# Install Java from https://www.oracle.com/java/technologies/downloads/
# Then run:
git clone <repository-url>
cd <project-folder>
npm install
npx playwright install
npm run test:smoke
```

### Troubleshooting

| Issue | Solution |
|-------|----------|
| `node: command not found` | Restart terminal after Node.js installation |
| `java: command not found` | Add Java to PATH and restart terminal |
| Browser install fails | Run `npx playwright install --with-deps` |
| Permission denied | Use `sudo` (macOS/Linux) or run as Admin (Windows) |
| Tests timeout | Check internet connection, increase timeout in config |

---

## Running Tests in Specific Browser

### Available Browsers

| Browser | Engine | Command |
|---------|--------|---------|
| Chrome | Chromium | `npm run test:chrome` |
| Firefox | Gecko | `npm run test:firefox` |
| Safari | WebKit | `npm run test:webkit` |

### Using NPM Scripts

```bash
# Run all tests on Chrome only
npm run test:chrome

# Run all tests on Firefox only
npm run test:firefox

# Run all tests on Safari only
npm run test:webkit
```

### Using Command Line Arguments

```bash
# Run on specific browser
npx playwright test --project=chromium
npx playwright test --project=firefox
npx playwright test --project=webkit

# Run specific test file on Chrome
npx playwright test login.feature --project=chromium

# Run tests with specific tag on Firefox
npm run bddgen && npx playwright test --project=firefox --grep @smoke
```

### Run on Multiple Browsers

```bash
# Run on Chrome and Firefox (not Safari)
npx playwright test --project=chromium --project=firefox

# Run on all browsers (default behavior)
npm test
```

### Run with Browser Visible (Headed Mode)

```bash
# All browsers - headed
npm run test:headed

# Specific browser - headed
npx playwright test --project=chromium --headed
npx playwright test --project=firefox --headed
npx playwright test --project=webkit --headed
```

### Combine Browser + Tags + Environment

```bash
# Chrome + Smoke tests + Staging environment
TEST_ENV=staging npm run bddgen && TEST_ENV=staging npx playwright test --project=chromium --grep @smoke

# Firefox + Negative tests + Headed
npm run bddgen && npx playwright test --project=firefox --grep @negative --headed

# All browsers + Smoke tests
npm run test:smoke
```

### Debug Mode (Step Through)

```bash
# Debug on Chrome
npx playwright test --project=chromium --debug

# Debug specific test
npx playwright test --project=chromium --debug --grep "Successful login"
```

### UI Mode (Interactive)

```bash
# Open Playwright UI (select browser in UI)
npm run test:ui
```

### Browser Configuration

Browsers are configured in `playwright.config.ts`:

```typescript
projects: [
    {
        name: 'chromium',
        use: { ...devices['Desktop Chrome'] },
    },
    {
        name: 'firefox',
        use: { ...devices['Desktop Firefox'] },
    },
    {
        name: 'webkit',
        use: { ...devices['Desktop Safari'] },
    },
],
```

### Add Mobile Browsers

Edit `playwright.config.ts` to enable mobile testing:

```typescript
projects: [
    // Desktop browsers
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
    { name: 'firefox', use: { ...devices['Desktop Firefox'] } },
    { name: 'webkit', use: { ...devices['Desktop Safari'] } },

    // Mobile browsers (uncomment to enable)
    { name: 'Mobile Chrome', use: { ...devices['Pixel 5'] } },
    { name: 'Mobile Safari', use: { ...devices['iPhone 12'] } },
],
```

Run mobile tests:
```bash
npx playwright test --project="Mobile Chrome"
npx playwright test --project="Mobile Safari"
```

### Quick Reference

| What You Want | Command |
|---------------|---------|
| Chrome only | `npm run test:chrome` |
| Firefox only | `npm run test:firefox` |
| Safari only | `npm run test:webkit` |
| Chrome + see browser | `npx playwright test --project=chromium --headed` |
| Chrome + smoke tests | `npm run bddgen && npx playwright test --project=chromium --grep @smoke` |
| Chrome + debug mode | `npx playwright test --project=chromium --debug` |
| All browsers | `npm test` |

---

## NPM Scripts Reference

### Test Execution

| Command | Description |
|---------|-------------|
| `npm test` | Run all tests (headless) |
| `npm run test:headed` | Run with browser visible |
| `npm run test:ui` | Open Playwright UI mode |
| `npm run test:debug` | Run in debug mode |

### Browser-Specific

| Command | Description |
|---------|-------------|
| `npm run test:chrome` | Run on Chrome only |
| `npm run test:firefox` | Run on Firefox only |
| `npm run test:webkit` | Run on Safari only |

### Tag-Based

| Command | Description |
|---------|-------------|
| `npm run test:smoke` | Run @smoke tagged tests |
| `npm run test:positive` | Run @positive tagged tests |
| `npm run test:negative` | Run @negative tagged tests |

### Environment-Specific

| Command | Description |
|---------|-------------|
| `npm run test:dev` | Run against dev environment |
| `npm run test:staging` | Run against staging environment |
| `npm run test:prod` | Run against production environment |

### Reports

| Command | Description |
|---------|-------------|
| `npm run report` | Open Playwright HTML report |
| `npm run allure:report` | Generate and open Allure report |
| `npm run allure:generate` | Generate Allure report only |
| `npm run allure:open` | Open existing Allure report |

### Code Quality

| Command | Description |
|---------|-------------|
| `npm run lint` | Check code for issues |
| `npm run lint:fix` | Auto-fix code issues |
| `npm run format` | Format code with Prettier |
| `npm run format:check` | Check code formatting |

---

## Writing Tests

### Step 1: Create a Feature File

Location: `e2e/features/your-feature.feature`

```gherkin
@smoke
Feature: Login functionality

    Background:
        Given I am on the login page

    @positive
    Scenario: Successful login with valid credentials
        When I login as "standard" user
        Then I should see the products page

    @negative
    Scenario: Login with locked out user
        When I login as "locked" user
        Then I should see locked out error
```

### Step 2: Create Step Definitions

Location: `e2e/steps/your-feature.steps.ts`

```typescript
import { expect } from '@playwright/test';
import { createBdd } from 'playwright-bdd';
import { LoginPage } from '../pages/LoginPage';
import { users, errorMessages } from '../fixtures/testData';

const { Given, When, Then } = createBdd();

let loginPage: LoginPage;

Given('I am on the login page', async ({ page }) => {
    loginPage = new LoginPage(page);
    await loginPage.navigateToLogin();
});

When('I login as {string} user', async ({}, userType: string) => {
    const user = users[userType];
    await loginPage.login(user.username, user.password);
});

Then('I should see the products page', async ({ page }) => {
    await expect(page).toHaveURL(/.*inventory.html/);
});

Then('I should see locked out error', async ({}) => {
    const error = await loginPage.getErrorMessage();
    expect(error).toBe(errorMessages.lockedOut);
});
```

### Step 3: Run the Test

```bash
# Generate BDD files and run
npm test

# Or run specific feature
npm test -- --grep "Login functionality"
```

---

## Page Object Model

### BasePage (Common Methods)

Location: `e2e/pages/BasePage.ts`

All page objects extend BasePage to inherit common methods:

```typescript
import { BasePage } from './BasePage';

export class YourPage extends BasePage {
    // Your page-specific code
}
```

### Available BasePage Methods

| Method | Description |
|--------|-------------|
| `navigate(url)` | Navigate to a URL |
| `waitForPageLoad()` | Wait for DOM content loaded |
| `waitForElement(locator)` | Wait for element to be visible |
| `clickElement(locator)` | Wait and click element |
| `fillInput(locator, value)` | Wait and fill input |
| `getText(locator)` | Wait and get text content |
| `isElementVisible(locator)` | Check if element is visible |
| `waitForURL(pattern)` | Wait for URL to match pattern |
| `takeScreenshot(name)` | Take a screenshot |

### Creating a New Page Object

```typescript
// e2e/pages/CheckoutPage.ts
import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class CheckoutPage extends BasePage {
    // Locators
    readonly firstNameInput: Locator;
    readonly lastNameInput: Locator;
    readonly zipCodeInput: Locator;
    readonly continueButton: Locator;

    constructor(page: Page) {
        super(page);
        this.firstNameInput = page.locator('[data-test="firstName"]');
        this.lastNameInput = page.locator('[data-test="lastName"]');
        this.zipCodeInput = page.locator('[data-test="postalCode"]');
        this.continueButton = page.locator('[data-test="continue"]');
    }

    // Actions
    async fillCheckoutInfo(firstName: string, lastName: string, zipCode: string): Promise<void> {
        await this.fillInput(this.firstNameInput, firstName);
        await this.fillInput(this.lastNameInput, lastName);
        await this.fillInput(this.zipCodeInput, zipCode);
    }

    async clickContinue(): Promise<void> {
        await this.clickElement(this.continueButton);
    }
}
```

---

## Test Data Management

### Static Test Data

Location: `e2e/fixtures/testData.ts`

```typescript
import { users, errorMessages, pageTitles } from '../fixtures/testData';

// Use predefined users
const standardUser = users.standard;    // { username: 'standard_user', password: 'secret_sauce' }
const lockedUser = users.locked;        // { username: 'locked_out_user', password: 'secret_sauce' }

// Use predefined error messages
const lockedError = errorMessages.lockedOut;
const invalidError = errorMessages.invalidCredentials;

// Use predefined page titles
const inventoryTitle = pageTitles.inventory;  // 'Products'
```

### Available Users

| User Type | Username | Use Case |
|-----------|----------|----------|
| `standard` | standard_user | Happy path testing |
| `locked` | locked_out_user | Locked account testing |
| `problem` | problem_user | Problem scenarios |
| `performance` | performance_glitch_user | Performance testing |
| `error` | error_user | Error handling |
| `visual` | visual_user | Visual testing |
| `invalid` | invalid_user | Invalid credentials |

### Dynamic Test Data (Faker)

```typescript
import {
    generateFakeUser,
    generateEmail,
    generateFirstName,
    generateLastName,
    generateZipCode,
    generatePhone,
    generateRandomNumber,
    faker
} from '../fixtures/testData';

// Generate complete user
const user = generateFakeUser();
console.log(user.firstName);        // "Emma"
console.log(user.email);            // "emma.smith@gmail.com"
console.log(user.address.zipCode);  // "78701"

// Generate individual values
const email = generateEmail();           // "john.doe@yahoo.com"
const firstName = generateFirstName();   // "Michael"
const zipCode = generateZipCode();       // "90210"
const quantity = generateRandomNumber(1, 10);  // 7

// Direct faker access for advanced usage
const jobTitle = faker.person.jobTitle();      // "Software Engineer"
const company = faker.company.name();          // "Acme Corp"
```

### Faker Helper Functions

| Function | Returns | Example |
|----------|---------|---------|
| `generateFirstName()` | string | "Sarah" |
| `generateLastName()` | string | "Johnson" |
| `generateFullName()` | string | "Sarah Johnson" |
| `generateEmail()` | string | "sarah.j@gmail.com" |
| `generatePassword(length?)` | string | "xK9#mPq2$v" |
| `generatePhone()` | string | "555-123-4567" |
| `generateStreetAddress()` | string | "123 Oak Street" |
| `generateCity()` | string | "Austin" |
| `generateState()` | string | "Texas" |
| `generateZipCode()` | string | "78701" |
| `generateRandomString(length?)` | string | "aB3xY7mK9p" |
| `generateRandomNumber(min?, max?)` | number | 42 |
| `generateFakeUser()` | FakeUser object | Complete user profile |

---

## Environment Configuration

Location: `e2e/config/environments.ts`

### Available Environments

| Environment | Base URL | Timeout |
|-------------|----------|---------|
| dev | https://www.saucedemo.com | 60s |
| staging | https://www.saucedemo.com | 45s |
| prod | https://www.saucedemo.com | 30s |

### Running Tests by Environment

```bash
# Development
npm run test:dev

# Staging
npm run test:staging

# Production (default)
npm run test:prod
```

### Adding a New Environment

Edit `e2e/config/environments.ts`:

```typescript
export const environments: Record<string, Environment> = {
    dev: {
        name: 'Development',
        baseUrl: 'https://dev.yoursite.com',
        timeout: 60000,
    },
    staging: {
        name: 'Staging',
        baseUrl: 'https://staging.yoursite.com',
        timeout: 45000,
    },
    prod: {
        name: 'Production',
        baseUrl: 'https://www.yoursite.com',
        timeout: 30000,
    },
    // Add new environment
    qa: {
        name: 'QA',
        baseUrl: 'https://qa.yoursite.com',
        timeout: 45000,
    },
};
```

Then run: `TEST_ENV=qa npm test`

---

## Hooks

Location: `e2e/hooks/hooks.ts`

### Current Hooks

| Hook | Description |
|------|-------------|
| After | Takes screenshot on test failure |

### Screenshot on Failure

Screenshots are automatically saved to `screenshots/` folder when a test fails.

Format: `{test_title}_{timestamp}.png`

### Adding New Hooks

```typescript
import { createBdd } from 'playwright-bdd';

const { Before, After, BeforeAll, AfterAll } = createBdd();

// Before each scenario
Before(async ({ page }) => {
    console.log('Starting test...');
    // Clear cookies, reset state, etc.
});

// After each scenario
After(async ({ page, $testInfo }) => {
    if ($testInfo.status === 'failed') {
        await page.screenshot({ path: `screenshots/${$testInfo.title}.png` });
    }
});

// Before all scenarios (runs once)
BeforeAll(async () => {
    console.log('Test suite starting...');
    // Global setup
});

// After all scenarios (runs once)
AfterAll(async () => {
    console.log('Test suite completed.');
    // Global cleanup
});
```

---

## Reports

### Playwright HTML Report

```bash
# Run tests
npm test

# Open report
npm run report
```

### Allure Report (BDD Style)

```bash
# Run tests (generates allure-results)
npm test

# Generate and open Allure report
npm run allure:report
```

### Allure Report Features

- Feature/Scenario/Step hierarchy
- Pass/Fail statistics with charts
- Test duration breakdown
- Screenshots on failure
- Historical trends (when run multiple times)
- Timeline view for parallel execution

### Report Locations

| Report | Location |
|--------|----------|
| Playwright HTML | `playwright-report/` |
| Playwright JSON | `test-results/results.json` |
| Allure Results | `allure-results/` |
| Allure Report | `allure-report/` |
| Screenshots | `screenshots/` |

---

## Code Quality

### ESLint (Linting)

```bash
# Check for issues
npm run lint

# Auto-fix issues
npm run lint:fix
```

### Prettier (Formatting)

```bash
# Format all files
npm run format

# Check formatting
npm run format:check
```

### Recommended Workflow

Before committing code:

```bash
# 1. Fix linting issues
npm run lint:fix

# 2. Format code
npm run format

# 3. Run tests
npm test
```

### IDE Setup (VS Code)

Install extensions:
- ESLint
- Prettier - Code formatter

Add to `.vscode/settings.json`:

```json
{
    "editor.formatOnSave": true,
    "editor.defaultFormatter": "esbenp.prettier-vscode",
    "editor.codeActionsOnSave": {
        "source.fixAll.eslint": true
    }
}
```

---

## Best Practices

### Feature Files

1. **Use descriptive scenario names**
   ```gherkin
   # Good
   Scenario: User cannot login with locked account

   # Bad
   Scenario: Test login
   ```

2. **Tag scenarios appropriately**
   ```gherkin
   @smoke @positive
   Scenario: Successful login

   @negative @security
   Scenario: Login with invalid credentials
   ```

3. **Use Background for common steps**
   ```gherkin
   Background:
       Given I am on the login page
   ```

4. **Use Scenario Outline for data-driven tests**
   ```gherkin
   Scenario Outline: Login with valid users
       When I login as "<userType>" user
       Then I should see the products page

   Examples:
       | userType    |
       | standard    |
       | performance |
   ```

### Step Definitions

1. **Keep steps reusable**
   ```typescript
   // Good - reusable
   When('I login as {string} user', ...)

   // Bad - too specific
   When('I login as standard user with secret_sauce password', ...)
   ```

2. **Use fixtures for test data**
   ```typescript
   // Good
   const user = users[userType];

   // Bad
   const username = 'standard_user';
   const password = 'secret_sauce';
   ```

3. **Initialize page objects in Given steps**
   ```typescript
   Given('I am on the login page', async ({ page }) => {
       loginPage = new LoginPage(page);
       await loginPage.navigateToLogin();
   });
   ```

### Page Objects

1. **Use meaningful locator names**
   ```typescript
   // Good
   readonly loginButton: Locator;

   // Bad
   readonly btn1: Locator;
   ```

2. **Prefer data-test attributes**
   ```typescript
   // Good - stable
   page.locator('[data-test="login-button"]')

   // Bad - fragile
   page.locator('.btn.primary.large')
   ```

3. **Create methods for complex actions**
   ```typescript
   // Good - encapsulated
   async login(username: string, password: string) {
       await this.fillInput(this.usernameInput, username);
       await this.fillInput(this.passwordInput, password);
       await this.clickElement(this.loginButton);
   }
   ```

### Test Data

1. **Use Faker for unique data**
   ```typescript
   // Good - unique each run
   const email = generateEmail();

   // Bad - may cause conflicts
   const email = 'test@test.com';
   ```

2. **Use fixtures for known data**
   ```typescript
   // Good - centralized
   expect(error).toBe(errorMessages.lockedOut);

   // Bad - hardcoded
   expect(error).toBe('Epic sadface: Sorry, this user has been locked out.');
   ```

### General

1. **Run linting before commits**
   ```bash
   npm run lint:fix && npm run format
   ```

2. **Keep tests independent**
   - Each test should run in isolation
   - Don't rely on other tests' state

3. **Use appropriate waits**
   ```typescript
   // Good - explicit wait
   await this.waitForElement(this.button);

   // Bad - arbitrary timeout
   await page.waitForTimeout(5000);
   ```

4. **Handle test failures gracefully**
   - Screenshots are auto-captured on failure
   - Check Allure report for step-by-step details

---

## Quick Reference

### Run Tests
```bash
npm test                    # All tests
npm run test:smoke          # Smoke tests
npm run test:chrome         # Chrome only
npm run test:headed         # With browser
```

### View Reports
```bash
npm run report              # Playwright report
npm run allure:report       # Allure report
```

### Code Quality
```bash
npm run lint:fix            # Fix linting
npm run format              # Format code
```

### Environment
```bash
npm run test:dev            # Dev environment
npm run test:staging        # Staging environment
npm run test:prod           # Production
```

---

## Support

For issues or questions:
- Playwright docs: https://playwright.dev/docs
- playwright-bdd docs: https://github.com/vitalets/playwright-bdd
- Faker.js docs: https://fakerjs.dev/guide/
- Allure docs: https://docs.qameta.io/allure/
