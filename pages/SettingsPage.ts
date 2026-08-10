import { BrowserContext, expect, Page } from '@playwright/test';
import * as Testdata  from '../testdata/testdata.json';

export class SettingsPage{
    protected page : Page;
    protected context : BrowserContext;

   
    constructor(page: Page, context: BrowserContext){
        this.page = page;
        this.context = context;
    }

    async testSettingsUpdate(){
        
        await this.page.goto(Testdata.Data.Homepageurl);
        await this.page.getByRole('link', { name: 'log in', exact: true }).click();
        await this.page.getByPlaceholder('Username').click();
        await this.page.getByPlaceholder('Username').fill(Testdata.Data.admin);
        await this.page.getByPlaceholder('Password').click();
        await this.page.getByPlaceholder('Password').fill(Testdata.Data.adminpass);
        await this.page.locator('#loginbtn').click();
        await this.page.getByRole('menuitem', { name: 'Settings' }).click();
        await this.page.getByLabel('Full site name').click();
        await this.page.getByLabel('Full site name').fill(Testdata.Data.fullsitename);
        await this.page.getByLabel('Full site name').press('End');
        await this.page.getByRole('button', { name: 'Save changes' }).click();
        
        await expect(this.page.getByText('Changes saved')).toBeVisible();
    }
}