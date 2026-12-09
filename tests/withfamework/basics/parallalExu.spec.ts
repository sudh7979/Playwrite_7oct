//<<<<<<< HEAD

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
//=======

});
test (`verify edso learn app`,async({page})=>{
    await page.goto('https://www.edsolearn.com/');
    await page.waitForTimeout(2000);
    console.log("hi goodMorninig");
    
});
test (`verify google`,async({page})=>{
    await page.goto('https://www.google.com/');
    await page.waitForTimeout(2000);
});
test (`verify tcs app`,async({page})=>{
    await page.goto('https://www.tcs.com/');
    await page.waitForTimeout(2000);
//>>>>>>> a68e4fc55e41272f21f1bb906a36159d81dd1f4d
});