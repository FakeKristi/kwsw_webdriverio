import { Given, When, Then } from '@wdio/cucumber-framework';
import { expect, $ } from '@wdio/globals'

import LoginPage from '../pageobjects/login.page.js';
import SecurePage from '../pageobjects/secure.page.js';
import InventoryPage from "../pageobjects/inventory.page.ts";

const pages = {
    login: LoginPage
}

Given(/^I am on the (\w+) page$/, async (page) => {
    await pages[page].open()
});

When(/^I login with (.*) and (.*)$/, async (username, password) => {
    await LoginPage.login(username, password)
});

Then(/^I should see a flash message containing (.*)$/, async (message) => {
    await expect(SecurePage.flashAlert).toHaveText(expect.stringContaining(message));
});

Then(/^The url path should be (.*)$/, async (path)=> {
    await expect(browser).toHaveUrl(expect.stringContaining(path));
});
When(/^I click the logout button$/, async () => {
    await InventoryPage.logout()
});
Given(/^I am logged in with (.*) and (.*)$/, async (username, password) => {
    await LoginPage.login(username, password)
});
Then(/^I should be on the login page$/, async () => {
    await expect(LoginPage.btnSubmit).toBeExisting()
});