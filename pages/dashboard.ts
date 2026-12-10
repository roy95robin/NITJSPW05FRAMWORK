
// write all the locator and methods for dashboard page 

import { Locator, Page } from "@playwright/test";

export class dashBoardPage {

    page:Page
    products: Locator
    homePageProductPrice:Locator
    viewPageProductPrice:Locator
    viewPageProductName: Locator
    addToCartMessage :Locator
    cartButton:Locator
  
    constructor(page:Page){
        this.page = page
        this.products = this.page.locator('div.card-body')
        this.homePageProductPrice = this.page.locator('div.text-muted')
        this.viewPageProductName = this.page.locator('.rtl-text h2')
        this.viewPageProductPrice = this.page.locator('.rtl-text h3')
        this.addToCartMessage = this.page.locator('#toast-container')
        this.cartButton = this.page.locator('[routerlink="/dashboard/cart"]')

    }
// create a method to add the product to cart 
// button:' View'|' Add To Cart' ->> String literals value type 
    async searchProduct(productName :string , button:' View'|' Add To Cart'){
        await this.products.nth(0).waitFor()
        const totalProductCount = await this.products.count()
        // iterate through the loops 
        for(let i = 0; i < totalProductCount ; i++){
            const product = await this.products.nth(i)
// capture the product name and store it in a variable 
            const productText = await product.locator('b').textContent() 

            if(productText?.trim().toLowerCase()=== productName.trim().toLowerCase()){
                // find the button and perform the action 
                await product.getByRole('button',{name:button}).click()
                break
            }
        }
    }
        async navigateToCart (){
            await this.cartButton.click()
        }

}
