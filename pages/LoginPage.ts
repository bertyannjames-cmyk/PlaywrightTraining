import { BrowserContext, expect, Page } from '@playwright/test';
import * as Testdata  from '../testdata/testdata.json';

export class LoginPage{
    protected page : Page;
    protected context : BrowserContext;

    constructor(page: Page, context: BrowserContext){
        this.page = page;
        this.context = context;
    }

    async testValidLogin(){
        
        await this.page.goto(Testdata.Data.Loginpageurl);
        await this.page.getByPlaceholder('Username').click();
        await this.page.getByPlaceholder('Username').fill(Testdata.Data.admin);
        await this.page.getByPlaceholder('Password').click();
        await this.page.getByPlaceholder('Password').fill(Testdata.Data.adminpass);
        await this.page.locator('#loginbtn').click();

        await expect(this.page.getByLabel('User menu', { exact: true })).toBeVisible();
    }

}