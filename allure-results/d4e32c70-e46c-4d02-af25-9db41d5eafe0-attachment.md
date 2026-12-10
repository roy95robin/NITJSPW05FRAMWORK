# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: payment.spec.ts >> completes payment for one product
- Location: tests\payment.spec.ts:10:1

# Error details

```
Error: expect(locator).toContainText(expected) failed

Locator: locator('body')
Expected pattern: /Thankyou for the order\.[\s\S]*ADIDAS ORIGINAL/
Error: strict mode violation: locator('body') resolved to 2 elements:
    1) <body>…</body> aka locator('body').filter({ hasText: 'AutomationAutomation Practice' })
    2) <body _ngcontent-wya-c44="">…</body> aka locator('app-thanksorder body')

Call log:
  - Expect "toContainText" locator('body') with timeout 5000ms
  - waiting for locator('body')

```

# Page snapshot

```yaml
- generic [active] [ref=e1]:
  - generic [ref=e3]:
    - navigation [ref=e5]:
      - generic [ref=e7]:
        - link "Automation Automation Practice":
          - /url: ""
          - generic [ref=e8] [cursor=pointer]:
            - heading "Automation" [level=3] [ref=e9]
            - paragraph [ref=e10]: Automation Practice
      - text: 
      - link "🎤 Meet Rahul Shetty in person — QA Career Event, Hyderabad, 30 Jan — Get your pass!" [ref=e11] [cursor=pointer]:
        - /url: https://rahulshettyacademy.com/hyd-qa-summit
      - list [ref=e12]:
        - listitem [ref=e13] [cursor=pointer]:
          - button " HOME" [ref=e14]:
            - generic [ref=e15]: 
            - text: HOME
        - listitem
        - listitem [ref=e16] [cursor=pointer]:
          - button " ORDERS" [ref=e17]:
            - generic [ref=e18]: 
            - text: ORDERS
        - listitem [ref=e19] [cursor=pointer]:
          - button " Cart" [ref=e20]:
            - generic [ref=e21]: 
            - text: Cart
        - listitem [ref=e22] [cursor=pointer]:
          - button "Sign Out" [ref=e23]:
            - generic [aria-hidden] [ref=e24]: 
            - text: Sign Out
    - table [ref=e26]:
      - rowgroup [ref=e27]:
        - row [ref=e28]:
          - cell [ref=e29]:
            - table [ref=e30]:
              - rowgroup [ref=e31]:
                - row [ref=e32]:
                  - cell [ref=e33]
                - row [ref=e34]:
                  - cell [ref=e35]
                - row [ref=e36]:
                  - cell [ref=e37]
                - row [ref=e38]:
                  - cell [ref=e39]:
                    - table [ref=e40]:
                      - rowgroup [ref=e41]:
                        - row [ref=e42]:
                          - cell [ref=e43]:
                            - table [ref=e44]:
                              - rowgroup [ref=e45]:
                                - row [ref=e46]:
                                  - cell [ref=e47]:
                                    - heading "Thankyou for the order." [level=1] [ref=e48]
                                - row [ref=e49]:
                                  - cell "You can see all the Orders in Orders History Page" [ref=e50]:
                                    - text: You can see all the Orders in
                                    - generic [ref=e51] [cursor=pointer]: Orders History Page
                                - row [ref=e52]:
                                  - cell "| 6b1985c4f1e24e33a3ef1472 |" [ref=e53]
                - row [ref=e55]:
                  - cell [ref=e56]
                - row [ref=e57]:
                  - cell [ref=e58]:
                    - table [ref=e59]:
                      - rowgroup [ref=e60]:
                        - row [ref=e61]:
                          - cell [ref=e62]
                        - row [ref=e64]:
                          - cell [ref=e65]:
                            - img "Queen" [ref=e66]
                          - 'cell "ADIDAS ORIGINAL Qty: 1" [ref=e67]':
                            - generic [ref=e68]: ADIDAS ORIGINAL
                            - generic [ref=e69]: "Qty: 1"
                          - cell "$ 11500 Ready to Ship" [ref=e70]:
                            - generic [ref=e71]: $ 11500
                            - strong [ref=e73]: Ready to Ship
                        - row [ref=e74]:
                          - cell "Items in your order may ship separately. View your order for shipping updates." [ref=e75]: Items in your order may ship separately.View your order for shipping updates.
                        - row [ref=e76]:
                          - button "Click To Download Order Details in CSV" [ref=e77] [cursor=pointer]
                - row [ref=e78]:
                  - cell [ref=e79]
                - row [ref=e80]:
                  - cell [ref=e81]:
                    - table [ref=e82]:
                      - rowgroup [ref=e83]:
                        - row [ref=e84]:
                          - cell [ref=e85]
                        - row [ref=e86]:
                          - cell "Questions? We're on call." [ref=e87]
                        - row [ref=e88]:
                          - cell "Monday to Friday 9am - 9pm" [ref=e89]
                        - row [ref=e90]:
                          - cell "Saturday to Sunday 10am - 6pm" [ref=e91]
                        - row [ref=e92]:
                          - cell "dummywebsite@rahulshettyacademy.com" [ref=e93]
                        - row [ref=e94]:
                          - cell [ref=e95]
                - row [ref=e96]:
                  - cell [ref=e97]
                - row
  - generic "Order Placed Successfully" [ref=e99]
```

# Test source

```ts
  1  | import { expect, test } from "@playwright/test";
  2  | import { CartPage } from "../pages/cartPage";
  3  | import { dashBoardPage } from "../pages/dashboard";
  4  | import { LoginPage } from "../pages/loginPage";
  5  | import { PaymentPage } from "../pages/paymentPage";
  6  | import loginData from "../testdata/login.json";
  7  | import { paymentData } from "../testdata/paymentData";
  8  | import productData from "../testdata/product.json";
  9  | 
  10 | test("completes payment for one product", async ({ page }) => {
  11 |     const loginPage = new LoginPage(page);
  12 |     const dashboardPage = new dashBoardPage(page);
  13 |     const cartPage = new CartPage(page);
  14 |     const paymentPage = new PaymentPage(page);
  15 |     const product = productData[0];
  16 | 
  17 |     await loginPage.gotoUrl(loginData.url);
  18 |     await loginPage.loginDetails(loginData.email, loginData.password);
  19 |     await dashboardPage.searchProduct(product.productName, " Add To Cart");
  20 |     await dashboardPage.navigateToCart();
  21 |     await cartPage.proceedToCheckout();
  22 | 
  23 |     await paymentPage.fillPaymentDetails(paymentData);
  24 |     await paymentPage.placeOrder();
  25 | 
> 26 |     await expect(page.locator("body")).toContainText(
     |                                        ^ Error: expect(locator).toContainText(expected) failed
  27 |         new RegExp(`Thankyou for the order\\.[\\s\\S]*${product.productName}`),
  28 |     );
  29 | });
  30 | 
```