
import { Locator, Page } from "@playwright/test";

export class pageLogin {

    constructor(page){
        this.page = page
        this.email = this.page.locator('#userEmail')
        this.password = this.page.locator('#userPassword')
        this.loginButton = this.page.locator('#login')
        this.errorMessage = this.page.locator('#toast-container')
        this.LoginPagevalue = this.page.locator('.fa-sign-out')

    }
    async gotoUrl(url){
        await this.page.goto(url)
    }

    async loginDetails(username, password){
        await this.email.fill(username)
        await this.password.fill(password)
        await this.loginButton.click()
    }

}