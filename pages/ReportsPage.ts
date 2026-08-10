import { BrowserContext, expect, Page } from '@playwright/test';
import * as Testdata  from '../testdata/testdata.json';

export class ReportsPage{
    protected page : Page;
    protected context : BrowserContext;

    constructor(page: Page, context: BrowserContext){
        this.page = page;
        this.context = context;
    }

    async testViewReport(){

        await this.page.goto(Testdata.Data.reportpageurl);
        await this.page.getByRole('link', { name: Testdata.Data.reportname }).click();
        
        await expect(this.page.getByRole('combobox', { name: 'Report type' })).toBeVisible();
    }

}