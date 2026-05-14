# Playwright Automation Framework (JavaScript/TypeScript)

A modular, scalable UI automation framework built with Playwright, designed to support cross‑browser testing, API validation, CI/CD integration, and environment‑based configuration.

This project demonstrates real‑world automation practices used in modern SDET roles, including Page Object Model (POM), reusable utilities, environment variables, and integration with Azure DevOps pipelines.

---

## 🚀 Features

- Playwright UI Automation (Chromium, WebKit, Firefox)
- Page Object Model (POM) architecture
- Reusable utilities & helpers
- Environment‑based configuration (dev, test, prod)
- API testing integration using Playwright’s request context
- Cross‑browser & cross‑device testing
- Visual testing ready (Percy or Playwright snapshots)
- CI/CD pipeline support (Azure DevOps or GitHub Actions)
- Structured test reporting
- Easy to scale and extend

---

## 📁 Project Structure

├── tests/
│   ├── ui/
│   ├── api/
│   └── regression/
├── pages/
│   ├── login.page.js
│   ├── dashboard.page.js
│   └── …
├── utils/
│   ├── helpers.js
│   ├── testData.js
│   └── env.js
├── config/
│   ├── dev.json
│   ├── test.json
│   └── prod.json
├── playwright.config.js
├── package.json
└── README.md

---

## 🧪 Running Tests

**Install dependencies**

npm install

**Run all tests**
npx playwright test

**Run tests in headed mode**
npx playwright test –headed

**Run tests in a specific browser**
npx playwright test –project=chromium

---

## 🌐 Environment Support

Run tests in a specific environment:
ENV=test npx playwright test

---

## 🔌 API Testing Integration

Example API test:
```js
const response = await request.get('/api/users');
expect(response.status()).toBe(200);


Supports:
• CRUD operations
• Auth flows
• Error handling
• Schema validation (optional)

📊 Reporting
Supports:
• Playwright HTML report
• Trace viewer
• Screenshots on failure
• Video recording (optional)
Generate report: npx playwright show-report

🔄 CI/CD Integration
This framework is ready for:
• Azure DevOps Pipelines
• GitHub Actions
• Jenkins
• CircleCI
Includes:
• Install dependencies
• Run tests
• Publish HTML report
• Upload traces/screenshots

🧱 Tech Stack
• Playwright
• JavaScript / TypeScript
• Node.js
• Azure DevOps (optional)
• BrowserStack (optional)
• Percy (optional)

🎯 Why This Project Matters
This framework demonstrates:
• Real‑world automation architecture
• Scalable test design
• CI/CD readiness
• API + UI testing in one solution
• Modern SDET engineering practices
It reflects the same skills used to achieve an 80% increase in automation coverage in my professional role.

Christine Williams
SDET | QA Automation Engineer
LinkedIn: https://www.linkedin.com/in/christine-williams-949b147a
GitHub: https://github.com/QAwilliamsca