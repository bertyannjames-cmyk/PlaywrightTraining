import { BrowserContext, expect, Page } from '@playwright/test';
import * as Testdata  from '../testdata/testdata.json';
import { faker } from '@faker-js/faker';

export class CoursePage{
    protected page : Page;
    protected context : BrowserContext;

    constructor(page: Page, context: BrowserContext){
        this.page = page;
        this.context = context;
    }

    async testAddCourse(){
        await this.page.goto(Testdata.Data.Homepageurl);
        await this.page.getByRole('link', { name: 'log in', exact: true }).click();
        await this.page.getByPlaceholder('Username').click();
        await this.page.getByPlaceholder('Username').fill(Testdata.Data.admin);
        await this.page.getByPlaceholder('Username').press('Tab');
        await this.page.getByPlaceholder('Password').fill(Testdata.Data.adminpass);
        await this.page.locator('#loginbtn').click();
        await this.page.getByRole('menuitem', { name: 'My courses' }).click();
        await this.page.getByRole('button', { name: 'Create course' }).click();
        await this.page.getByLabel('Course full name', { exact: true }).click();
        await this.page.getByLabel('Course full name', { exact: true }).fill(Testdata.Data.coursename);
        await this.page.getByLabel('Course short name', { exact: true }).click();
        await this.page.getByLabel('Course short name', { exact: true }).fill(Testdata.Data.courseshortname);
        await this.page.getByLabel('Course ID number', { exact: true }).click();
        await this.page.getByLabel('Course ID number', { exact: true }).fill(Testdata.Data.courseid);
        await this.page.frameLocator('#id_summary_editor_ifr').locator('#tinymce:nth-of-type(1) > p:nth-of-type(1)').click();
        await this.page.frameLocator('#id_summary_editor_ifr').locator('#tinymce:nth-of-type(1) > p:nth-of-type(1)').fill('Demo CourseZZZ');
        await this.page.getByRole('button', { name: 'Save and display' }).click();

        await expect(this.page.getByText(Testdata.Data.coursename)).toBeVisible();
    }

}