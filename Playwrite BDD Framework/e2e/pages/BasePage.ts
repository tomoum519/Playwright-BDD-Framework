import { Page, Locator } from '@playwright/test';

export class BasePage {
    readonly page: Page;

    constructor(page: Page) {
        this.page = page;
    }

    async navigate(url: string): Promise<void> {
        await this.page.goto(url);
    }

    async waitForPageLoad(): Promise<void> {
        await this.page.waitForLoadState('domcontentloaded');
    }

    async waitForNetworkIdle(): Promise<void> {
        await this.page.waitForLoadState('networkidle');
    }

    async getPageTitle(): Promise<string> {
        return await this.page.title();
    }

    async getPageUrl(): Promise<string> {
        return this.page.url();
    }

    async takeScreenshot(name: string): Promise<void> {
        await this.page.screenshot({ path: `screenshots/${name}.png` });
    }

    async waitForElement(locator: Locator, timeout: number = 5000): Promise<void> {
        await locator.waitFor({ state: 'visible', timeout });
    }

    async clickElement(locator: Locator): Promise<void> {
        await this.waitForElement(locator);
        await locator.click();
    }

    async fillInput(locator: Locator, value: string): Promise<void> {
        await this.waitForElement(locator);
        await locator.fill(value);
    }

    async getText(locator: Locator): Promise<string | null> {
        await this.waitForElement(locator);
        return await locator.textContent();
    }

    async isElementVisible(locator: Locator): Promise<boolean> {
        return await locator.isVisible();
    }

    async isElementEnabled(locator: Locator): Promise<boolean> {
        return await locator.isEnabled();
    }

    async scrollToElement(locator: Locator): Promise<void> {
        await locator.scrollIntoViewIfNeeded();
    }

    async clearAndFill(locator: Locator, value: string): Promise<void> {
        await this.waitForElement(locator);
        await locator.clear();
        await locator.fill(value);
    }

    async pressKey(key: string): Promise<void> {
        await this.page.keyboard.press(key);
    }

    async acceptDialog(): Promise<void> {
        this.page.on('dialog', async (dialog) => {
            await dialog.accept();
        });
    }

    async dismissDialog(): Promise<void> {
        this.page.on('dialog', async (dialog) => {
            await dialog.dismiss();
        });
    }
}
