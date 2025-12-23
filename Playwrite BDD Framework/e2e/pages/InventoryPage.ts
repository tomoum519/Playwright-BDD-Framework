import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class InventoryPage extends BasePage {
    readonly titleElement: Locator;
    readonly inventoryList: Locator;
    readonly cartBadge: Locator;
    readonly burgerMenuButton: Locator;
    readonly logoutLink: Locator;

    constructor(page: Page) {
        super(page);

        // Locators
        this.titleElement = page.locator('.title');
        this.inventoryList = page.locator('.inventory_list');
        this.cartBadge = page.locator('.shopping_cart_badge');
        this.burgerMenuButton = page.locator('#react-burger-menu-btn');
        this.logoutLink = page.locator('#logout_sidebar_link');
    }

    async isOnInventoryPage(): Promise<boolean> {
        return this.getPageUrl().then((url) => url.includes('/inventory.html'));
    }

    async getTitle(): Promise<string | null> {
        return await this.getText(this.titleElement);
    }

    async logout(): Promise<void> {
        await this.clickElement(this.burgerMenuButton);
        await this.waitForElement(this.logoutLink);
        await this.clickElement(this.logoutLink);
    }

    async isInventoryListVisible(): Promise<boolean> {
        return await this.isElementVisible(this.inventoryList);
    }

    async getCartBadgeCount(): Promise<string | null> {
        if (await this.isElementVisible(this.cartBadge)) {
            return await this.getText(this.cartBadge);
        }
        return null;
    }
}
