import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class LoginPage extends BasePage {
    readonly usernameInput: Locator;
    readonly passwordInput: Locator;
    readonly loginButton: Locator;
    readonly errorMessage: Locator;

    constructor(page: Page) {
        super(page);

        // Locators
        this.usernameInput = page.locator('[data-test="username"]');
        this.passwordInput = page.locator('[data-test="password"]');
        this.loginButton = page.locator('[data-test="login-button"]');
        this.errorMessage = page.locator('[data-test="error"]');
    }

    async navigateToLogin(): Promise<void> {
        // Uses baseURL from playwright.config.ts (set by environment config)
        await this.navigate('/');
        await this.waitForPageLoad();
    }

    async login(username: string, password: string): Promise<void> {
        await this.fillInput(this.usernameInput, username);
        await this.fillInput(this.passwordInput, password);
        await this.clickElement(this.loginButton);
    }

    async enterUsername(username: string): Promise<void> {
        await this.fillInput(this.usernameInput, username);
    }

    async enterPassword(password: string): Promise<void> {
        await this.fillInput(this.passwordInput, password);
    }

    async clickLoginButton(): Promise<void> {
        await this.clickElement(this.loginButton);
    }

    async getErrorMessage(): Promise<string | null> {
        return await this.getText(this.errorMessage);
    }

    async isErrorMessageVisible(): Promise<boolean> {
        return await this.isElementVisible(this.errorMessage);
    }
}
