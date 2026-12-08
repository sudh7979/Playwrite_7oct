import { test, Page } from "@playwright/test";


// test(`verify edso servic app`,async({page})=>{
//     await page.goto('https://www.edso.in/');
//     await page.waitForTimeout(2000);
// });

test (`verify edso learn app`,async({page})=>{
    await page.goto('https://www.edsolearn.com/');
    
});

test (`verify orang app`,async({page})=>{
    await page.goto('https://www.peoplenexusai.com/');
    await page.waitForTimeout(2000);
});

