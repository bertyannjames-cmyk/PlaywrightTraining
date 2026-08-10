import { test, expect, BrowserContext, Page } from '@playwright/test';
import { HomePage } from '../pages/HomePage'
import { LoginPage } from '../pages/LoginPage'
import { SettingsPage } from '../pages/SettingsPage';
import { ReportsPage } from '../pages/ReportsPage';
import { CoursePage } from '../pages/CoursePage';


var context: BrowserContext;
var page: Page; 
var home: HomePage;
var loginPage: LoginPage;
var settings: SettingsPage;
//var dashboard: DashboardPage;
var reports: ReportsPage;
var course: CoursePage;

test.beforeAll(async ({browser}) => {
  context = await browser.newContext();
  page = await context.newPage();
  home = new HomePage(page, context);
  loginPage = new LoginPage(page, context);
  settings = new SettingsPage(page, context);
  //dashboard = new DashboardPage(page, context);
  reports = new ReportsPage(page, context);
  course = new CoursePage(page, context);

})


//Verify & Navigate to Login link
test('Log in link', async ({ browser }) => {
  
  await home.testLoginLink();

});

//Login with valid credentials
test('Log in using valid credentials', async ({ browser }) => {
  
  await loginPage.testValidLogin();


});


//Update Settings
test('Update Settings', async ({ browser }) => {
  
  await settings.testSettingsUpdate();

  
});


//Add a course
test('Add a course', async ({ browser }) => {
  
  await course.testAddCourse();

  
});

/*
//View Report
test('View Report', async ({ browser }) => {
  
  await reports.testViewReport();

  
});*/