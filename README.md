# NetDocuments Test Automation

Test automation project for the NetDocuments website using Playwright.

## Tools Used

  Tool         Version    Description
  ------------ ---------- --------------------------------------
  Playwright   \^1.40.0   End-to-end test automation framework
  TypeScript   \^5.3.0    Typed programming language
  Node.js      v20+       JavaScript runtime environment
  npm          Latest     Package manager

## Prerequisites

1.  Node.js installed (version 20 or higher)
2.  npm or yarn installed
3.  A supported browser installed (Chrome, Firefox, or Safari)

## Installation

### 1. Install project dependencies

``` bash
cd test-automation
npm install
```

### 2. Install Playwright browsers

``` bash
npm run install:browsers
```

Or:

``` bash
npx playwright install
```

## Running the Tests

### Run all tests

``` bash
npm test
```

### Run tests in headed mode (with visible browser)

``` bash
npm run test:headed
```

### Run tests using the Playwright UI

``` bash
npm run test:ui
```

### Generate and view the HTML report

``` bash
npm run test:report
```

### Run tests only in Chromium

``` bash
npx playwright test --project=chromium
```

### Run API tests only

``` bash
npx playwright test tests/netdocuments.api.spec.ts
```

### Run UI/E2E tests only

``` bash
npx playwright test tests/netdocuments.spec.ts
```

## Project Structure

    test-automation/
    ├── tests/
    │   ├── netdocuments.spec.ts       # UI/E2E Tests
    │   ├── netdocuments.api.spec.ts   # API Tests
    │   ├── pages/
    │   │   └── home.page.ts           # Page Object Model
    │   └── fixtures/
    │       └── test-data.ts           # Test Data Configuration
    ├── playwright.config.ts
    ├── package.json
    ├── tsconfig.json
    └── README.md

## Test Scenarios

The project includes two types of tests: **UI/E2E Tests** and **API Tests**.

### UI/E2E Tests (netdocuments.spec.ts)

1.  Scenario 1: Main Page Elements Validation
    -   Verifies page title, URL, logo, buttons, and navigation
        elements.
2.  Scenario 2: Navigation Links Validation
    -   Validates navigation links such as Products, Solutions, and
        Pricing.
3.  Scenario 3: Search or Interactive Functionality Validation
    -   Checks the search functionality or other interactive elements
        available on the homepage.

### API Tests (netdocuments.api.spec.ts)

1.  Scenario 1: Validate main site returns 200 status
    -   Tests that the main site endpoint returns HTTP 200
    -   Validates response has content
2.  Scenario 2: Validate response headers
    -   Tests Content-Type header (text/html)
    -   Validates Cache-Control, Server, and Content-Length headers
    -   Confirms proper HTML structure (DOCTYPE, html tags)
3.  Scenario 3: Validate specific endpoint content
    -   Verifies NetDocuments content is present in response
    -   Validates meta tags (description, viewport)
    -   Confirms JavaScript and stylesheets are present

## Configuration

The playwright.config.ts file contains the main configuration settings:

-   baseURL: https://www.netdocuments.com\
-   timeout: 60000ms (60 seconds)\
-   actionTimeout: 15000ms\
-   navigationTimeout: 30000ms

## Troubleshooting

### npm install fails

Ensure the command is executed from the correct project directory:

``` bash
cd C:/Users/caio_/Desktop/test-automation
npm install
```

### Tests are failing

Possible causes include:

-   The NetDocuments website may include automation protection
    mechanisms such as CAPTCHA.
-   Network connectivity issues.
-   Changes to the website layout that require updating selectors in
    home.page.ts.

### Browser-related issues

Reinstall Playwright browsers:

``` bash
npx playwright install --with-deps
```

## License

This project is intended for testing and educational purposes.
