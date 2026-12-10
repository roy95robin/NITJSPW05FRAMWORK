
import {test,expect} from '@playwright/test'
import { LoginPage } from '../pages/loginPage'
import { dashBoardPage } from '../pages/dashboard'
import { ExcelUtils } from '../utils/ExcelUtils'
import path from 'node:path'

// provide the filepath and sheetname 
const filepath = path.join(__dirname , '../testdata/login.xlsx')
const sheetname = "LoginData"
let datas:any
try{
         datas = ExcelUtils.getExcelData(filepath,sheetname)
}catch(e){
    console.log(e);
}

let lp:LoginPage
let dp:dashBoardPage

test.beforeEach(async({page}) =>{
    lp = new LoginPage(page)
    dp = new dashBoardPage(page)
})
// we will apply the iteration using for of loop 
//const prod = datas[0]
for(let d of datas){
    console.log(d);
test(`Add an item to cart ${d.productName}` , async() =>{
await lp.gotoUrl(d.url)
await lp.loginDetails(d.username, d.password)
await expect(lp.LoginPagevalue).toBeVisible()
await dp.searchProduct(d.productName,' Add To Cart')
await dp.navigateToCart()
})
}
