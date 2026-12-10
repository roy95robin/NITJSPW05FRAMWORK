import { expect, test } from "@playwright/test";
import { CartPage } from "../pages/cartPage";
import { dashBoardPage } from "../pages/dashboard";
import { LoginPage } from "../pages/loginPage";
import { PaymentPage } from "../pages/paymentPage";
import loginData from "../testdata/login.json";
import { paymentData } from "../testdata/paymentData";
import productData from "../testdata/product.json";

test("completes payment for one product", async ({ page }) => {
    const loginPage = new LoginPage(page);
    const dashboardPage = new dashBoardPage(page);
    const cartPage = new CartPage(page);
    const paymentPage = new PaymentPage(page);
    const product = productData[0];

    await loginPage.gotoUrl(loginData.url);
    await loginPage.loginDetails(loginData.email, loginData.password);
    await dashboardPage.searchProduct(product.productName, " Add To Cart");
    await dashboardPage.navigateToCart();
    await cartPage.proceedToCheckout();

    await paymentPage.fillPaymentDetails(paymentData);
    await paymentPage.placeOrder();

    await expect(page.locator("app-thanksorder")).toContainText(
        new RegExp(`Thankyou for the order\\.[\\s\\S]*${product.productName}`),
    );
});


// Complete the framework with the help of an agents 
// Take a banking application and write the playwright framework in BDD formet
// Take the orange HRMS and perform the automation of 2 modules.