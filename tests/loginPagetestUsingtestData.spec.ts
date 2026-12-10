
import {test,expect} from '@playwright/test'
import { LoginPage } from '../pages/loginPage'
import data from '../testdata/login.json'

let lp:LoginPage

test.beforeEach(async({page}) =>{
     lp = new LoginPage(page)
    await lp.gotoUrl(data.url)
})

test('valid login', async() =>{
await lp.loginDetails(data.email, data.password)
await expect(lp.LoginPagevalue).toBeVisible()
})
test('invalid login', async() =>{
await lp.loginDetails(data.email, data.invalidPassword)
await expect(lp.errorMessage).toBeVisible()
})