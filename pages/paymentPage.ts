import { Locator, Page } from "@playwright/test";
import { PaymentData } from "../testdata/paymentData";

export class PaymentPage {
    page: Page;
    paymentMethod: Locator;
    cardNumber: Locator;
    expiryMonth: Locator;
    expiryYear: Locator;
    cvv: Locator;
    nameOnCard: Locator;
    country: Locator;
    placeOrderButton: Locator;

    constructor(page: Page) {
        this.page = page;
        this.paymentMethod = this.page.getByText("Payment Method", { exact: true });
        this.cardNumber = this.page.locator(".field").filter({ hasText: "Credit Card Number" }).locator("input");
        this.expiryMonth = this.page.locator("select.ddl").nth(0);
        this.expiryYear = this.page.locator("select.ddl").nth(1);
        this.cvv = this.page.locator(".field.small").filter({ hasText: "CVV Code" }).locator("input");
        this.nameOnCard = this.page.locator(".field").filter({ hasText: "Name on Card" }).locator("input");
        this.country = this.page.getByPlaceholder("Select Country");
        this.placeOrderButton = this.page.locator("a.action__submit");
    }

    productInOrder(productName: string): Locator {
        return this.page.getByText(productName, { exact: true });
    }

    async fillPaymentDetails(data: PaymentData): Promise<void> {
        await this.cardNumber.fill(data.cardNumber);
        await this.expiryMonth.selectOption(data.expiryMonth);
        await this.expiryYear.selectOption(data.expiryYear);
        await this.cvv.fill(data.cvv);
        await this.nameOnCard.fill(data.nameOnCard);
        await this.country.fill("");
        await this.country.pressSequentially(data.country);

        const countryOption = this.page
            .locator("button.ta-item")
            .filter({ has: this.page.getByText(data.country, { exact: true }) });
        await countryOption.click();
    }

    async placeOrder(): Promise<void> {
        await this.placeOrderButton.click();
    }
}
