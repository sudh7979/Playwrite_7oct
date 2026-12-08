
import { test, Page } from "@playwright/test";

test (`verify edso learn app`,async({page})=>{
    await page.goto('https://www.edsolearn.com/');
    await page.waitForTimeout(2000);
});
test (`verify google`,async({page})=>{
    await page.goto('https://www.google.com/');
    await page.waitForTimeout(2000);
});
test (`verify tcs app`,async({page})=>{
    await page.goto('https://www.tcs.com/');
    await page.waitForTimeout(2000);
});