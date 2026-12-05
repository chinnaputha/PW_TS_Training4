import {test, expect} from '@playwright/test';

test('Browser context example', async({browser}) => {
    const context1 = await browser.newContext();    
    const page = await context1.newPage();
    await page.goto('https://playwright.dev/');
    await expect(page).toHaveTitle(/Playwright/);


    const context2 = await browser.newContext();    
    const page2 = await context2.newPage();
    await page2.goto('https://Google.com/');
    await expect(page2).toHaveTitle(/Google/);

});
