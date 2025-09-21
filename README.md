# BF Playwright Tests

Read this in other languages: [Polski](README.pl.md)

## Overview

This project contains automated tests written in [Playwright](https://playwright.dev/) with TypeScript.  
It covers two main areas:

- **Saucedemo E2E tests** – end-to-end tests for the purchase and remove product flow
- **Jsonplaceholder API tests** – functional tests for a public REST API

## Project Structure

BenefitPlaywrightTests/  
├── data/ # Test data  
├── enums/ # Enums  
├── pages/ # Page Object Model classes  
├── tests/ # E2E + API  
├── utils/ # Utility functions  
├── package.json  
└── playwright.config.ts

## Scripts

Run all tests:  
 npx playwright test

Run tests with UI:  
 npx playwright test --ui

Run only API tests:  
 npx playwright test tests/api.spec.ts

Run only E2E tests:  
 npx playwright test tests/ui.spec.ts

Run lint:    
 npm run lint  

Run prettier:  
 npm run prettier

# Example Tests

E2E:  
Correctly placing an order for a product on Saucedemo  
Removing a product from the cart

API:  
API tests for GET, POST, PUT, PATCH, and DELETE on /posts and /comments

 GET /posts    
 GET /posts/1  
 GET /posts/1/comments  
 GET /comments?postId=1  
 POST /posts  
 PUT /posts/1  
 PATCH /posts/1  
 DELETE /posts/1

# Requirements

Node.js 18+  
npm or yarn  
Playwright 1.45+

# Installation

Clone the repository:

```
git clone <repository-url>
cd <project folder name>
```

Install dependencies:  
npm install

Install Playwright browsers:  
npx playwright install

License  
This project is for educational and testing purposes only.
