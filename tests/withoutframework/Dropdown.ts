<<<<<<< HEAD

// import { Browser,BrowserContext,chromium, Locator, Page } from "@playwright/test";

// async function Dropdown(){
//      //browser
//     let browser : Browser= await chromium.launch({
//         headless:false

//     });
   
//     //browser contex
//     let contex :BrowserContext = await browser.newContext();
    
//     // page
//     let page : Page = await browser.newPage();
//     await page.goto('https://www.letskodeit.com/practice');
    
    //fetch all option from dropdown
  // const options= await page.locator("#carselect").allTextContents();                  //allInnerTexts();
  // for(let c of options)
  //   {
  //   console.log(c);
  // }
  
  //1.select by value
  // await page.locator("#carselect").selectOption('Honda')
  // await page.waitForTimeout(2000);
  // //2.select by index
  //  await page.locator("#carselect").selectOption({index:1})
  //  await page.waitForTimeout(2000);
  // //3.select by visible text
  //  await page.locator("#carselect").selectOption({label:'BMW'})

   // Multiple select
// await page.locator("#multiple-select-example").selectOption(['orange','peach']);
   
// //get select value from dropdown
//  await page.waitForTimeout(2000);
// const value=await page.locator('#multiple-select-example').inputValue();  
//  console.log(value);
 
// }
// Dropdown();

=======

// import { Browser,BrowserContext,chromium, Locator, Page } from "@playwright/test";

// async function Dropdown(){
//      //browser
//     let browser : Browser= await chromium.launch({
//         headless:false

//     });
   
//     //browser contex
//     let contex :BrowserContext = await browser.newContext();
    
//     // page
//     let page : Page = await browser.newPage();
//     await page.goto('https://www.letskodeit.com/practice');
    
    //fetch all option from dropdown
  // const options= await page.locator("#carselect").allTextContents();                  //allInnerTexts();
  // for(let c of options)
  //   {
  //   console.log(c);
  // }
  
  //1.select by value
  // await page.locator("#carselect").selectOption('Honda')
  // await page.waitForTimeout(2000);
  // //2.select by index
  //  await page.locator("#carselect").selectOption({index:1})
  //  await page.waitForTimeout(2000);
  // //3.select by visible text
  //  await page.locator("#carselect").selectOption({label:'BMW'})

   // Multiple select
// await page.locator("#multiple-select-example").selectOption(['orange','peach']);
   
// //get select value from dropdown
//  await page.waitForTimeout(2000);
// const value=await page.locator('#multiple-select-example').inputValue();  
//  console.log(value);
 
// }
// Dropdown();

>>>>>>> a68e4fc55e41272f21f1bb906a36159d81dd1f4d
