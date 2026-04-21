import { Page, Locator} from "@playwright/test";
export class CheckoutOverviewPage {
    readonly page: Page;
    readonly completeHeader: Locator;
    constructor(page: Page) {
        this.page = page;
        this.completeHeader = this.page.locator('.complete-header');
    }
    
private getItem(productName: string): Locator {
    return this.page.locator('.cart_item', {hasText: productName});
}

getCartItems(): Locator {
    return this.page.locator('.cart_item');
}

async getAllItemNames(): Promise<string[]> {
    return await this.page.locator('.inventory_item_name').allTextContents();
}

async getTaxText(): Promise<string> {
    const taxLocator = this.page.locator('.summary_tax_label');
    return await taxLocator.textContent() || '';   
}

async getItemPriceText(productName: string): Promise<string> {
    const priceLocator = this.getItem(productName).locator('.inventory_item_price');
    return await priceLocator.textContent() || '';
}

async finishCheckout() {
    await this.page.click('#finish');
}
}
