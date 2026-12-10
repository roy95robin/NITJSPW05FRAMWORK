
import {test,expect} from '@playwright/test'
import { dashBoardPage } from '../pages/dashboard'
import { LoginPage } from '../pages/loginPage'
import data from '../testdata/login.json'
import product from '../testdata/product.json'

let lp:LoginPage
let dp:dashBoardPage

test.beforeEach(async({page}) =>{
lp = new LoginPage(page)
dp = new dashBoardPage(page)
await lp.gotoUrl(data.url)
await lp.loginDetails(data.email, data.password)
await expect(lp.LoginPagevalue).toBeVisible()
})

for (let p of product){
 test( `add the produt to cart ${p.productName}`, async() =>{
    await dp.searchProduct(p.productName,' Add To Cart')
    await expect(dp.addToCartMessage).toContainText(p.SuccessMessage)
    await dp.navigateToCart()
 })
 test( `view  produt  ${p.productName}`, async() =>{
    await dp.searchProduct(p.productName,' View')
    await expect(dp.viewPageProductName).toHaveText(p.productName)
 })

}