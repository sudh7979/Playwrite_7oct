import { Browser, BrowserContext, chromium, Page } from "@playwright/test";

async function WindowHandle() {
    let browser:Browser= await chromium.launch({
        headless:false
    }

    );
    let context :BrowserContext = await browser.newContext();
    let page:Page = await context.newPage();
    
    await page.goto("https://www.letskodeit.com/practice");
    
    // handle window
const [child]= await Promise.all([
    context.waitForEvent('page'),
    //page.locator('#openwindow').click()

   
]);
    // apply wait for new window
    await child.waitForLoadState();

    //perform action on child
    await child.getByText('INTERVIEW').click();
    
    // print title of child window
    console.log(await child.title());
    
     await child.close();

   //jump child to parent
   await page.bringToFront();
   
   await page.locator('#bmwcheck').click();
   //await child.waitForTimeout(3000);

   page.close();
   browser.close();




}
WindowHandle();