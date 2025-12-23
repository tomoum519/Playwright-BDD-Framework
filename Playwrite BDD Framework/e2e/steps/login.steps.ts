import { expect } from '@playwright/test';
import { createBdd } from 'playwright-bdd';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';
import { users, errorMessages, pageTitles } from '../fixtures/testData';

const { Given, When, Then } = createBdd();

let loginPage: LoginPage;
let inventoryPage: InventoryPage;

// ============================================
// Given Steps
// ============================================

Given('I am on the login page', async ({ page }) => {
    loginPage = new LoginPage(page);
    inventoryPage = new InventoryPage(page);
    await loginPage.navigateToLogin();
});

// ============================================
// When Steps
// ============================================

When('I enter username {string}', async ({}, username: string) => {
    await loginPage.enterUsername(username);
});

When('I enter password {string}', async ({}, password: string) => {
    await loginPage.enterPassword(password);
});

When('I click the login button', async ({}) => {
    await loginPage.clickLoginButton();
});

When(
    'I login with username {string} and password {string}',
    async ({}, username: string, password: string) => {
        await loginPage.login(username, password);
    }
);

// New step using fixtures - login by user type
When('I login as {string} user', async ({}, userType: string) => {
    const user = users[userType];
    if (!user) {
        throw new Error(
            `Unknown user type: ${userType}. Available: ${Object.keys(users).join(', ')}`
        );
    }
    await loginPage.login(user.username, user.password);
});

// ============================================
// Then Steps
// ============================================

Then('I should be redirected to the inventory page', async ({ page }) => {
    await expect(page).toHaveURL(/.*inventory.html/);
});

Then('I should see {string} as the page title', async ({}, expectedTitle: string) => {
    const title = await inventoryPage.getTitle();
    expect(title).toBe(expectedTitle);
});

Then('I should see error message {string}', async ({}, expectedError: string) => {
    const errorMessage = await loginPage.getErrorMessage();
    expect(errorMessage).toBe(expectedError);
});

// New steps using fixtures - verify specific error types
Then('I should see locked out error', async ({}) => {
    const errorMessage = await loginPage.getErrorMessage();
    expect(errorMessage).toBe(errorMessages.lockedOut);
});

Then('I should see invalid credentials error', async ({}) => {
    const errorMessage = await loginPage.getErrorMessage();
    expect(errorMessage).toBe(errorMessages.invalidCredentials);
});

Then('I should see username required error', async ({}) => {
    const errorMessage = await loginPage.getErrorMessage();
    expect(errorMessage).toBe(errorMessages.usernameRequired);
});

Then('I should see password required error', async ({}) => {
    const errorMessage = await loginPage.getErrorMessage();
    expect(errorMessage).toBe(errorMessages.passwordRequired);
});

Then('I should see the products page', async ({}) => {
    const title = await inventoryPage.getTitle();
    expect(title).toBe(pageTitles.inventory);
});
