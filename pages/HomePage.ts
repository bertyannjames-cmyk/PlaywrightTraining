import { BrowserContext, expect, Page } from '@playwright/test';
import * as Testdata  from '../testdata/testdata.json';

export class HomePage{
    protected page : Page;
    protected context : BrowserContext;

    constructor(page: Page, context: BrowserContext){
        this.page = page;
        this.context = context;
    }

    async testLoginLink(){
        await this.page.goto(Testdata.Data.Homepageurl);
        await this.page.getByRole('link', { name: 'log in', exact: true }).click();
        await expect(this.page).toHaveTitle(/Log in/);
    }

}