import { Page, Locator} from "@playwright/test";
export class CheckoutPage {
    readonly page: Page;
    readonly firstNameInput: Locator;
    readonly lastNameInput: Locator;
    readonly postalCodeInput: Locator;
    readonly continueButton: Locator;
    readonly errorMessage: Locator;
    constructor(page: Page) {
        this.page = page;
        this.firstNameInput = page.locator('#first-name');
        this.lastNameInput = page.locator('#last-name');
        this.postalCodeInput = page.locator('#postal-code');
        this.continueButton = page.locator('#continue');
        this.errorMessage = page.locator('.error-message-container');
        
    }

async fillCheckoutInformation(firstName: string, lastName: string, postalCode: string) {
    await this.firstNameInput.fill(firstName);
    await this.lastNameInput.fill(lastName);
    await this.postalCodeInput.fill(postalCode);
}

async fillFirstName(firstName: string) {
    await this.firstNameInput.fill(firstName);
}

async fillLastName(lastName: string) {
    await this.lastNameInput.fill(lastName);
}

async fillPostalCode(postalCode: string) {
    await this.postalCodeInput.fill(postalCode);
}

async continueToOverview() {
    await this.continueButton.click();
}
}
