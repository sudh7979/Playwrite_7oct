<<<<<<< HEAD

import { test, Page, expect } from "@playwright/test";

test (`verify sauce learn app`,async({page})=>{
    // await page.goto('https://www.saucedemo.com/');
    // await page.waitForTimeout(2000);
    // await page.getByPlaceholder('Username').fill('standard_user');
    // await page.waitForTimeout(2000);
    // await page.getByPlaceholder('Password').fill('secret_sauce');
    // await page.waitForTimeout(2000);
    // await page.locator('#login-button').click();
     
    // //Positive assert
    // await expect(await page.getByText('Products')).toBeVisible();
   
    // //Negative
    // await expect(await page.getByText('sid')).not.toBeVisible();
   
         //hard assert
    await page.goto('https://www.saucedemo.com/');
    await page.waitForTimeout(2000);
    
    await expect(await page.getByPlaceholder('Username')).toBeVisible();
    await page.getByPlaceholder('Username').fill('standard_user');
    await page.waitForTimeout(2000);
  
    await expect(await page.getByPlaceholder('Password')).toBeHidden();//hard
    await page.getByPlaceholder('Password').fill('secret_sauce');
    await page.waitForTimeout(2000);
    
    await expect(await page.locator('#login-button')).toBeVisible();
    await page.locator('#login-button').click();
    await page.waitForTimeout(2000);
    
    //Positive assert
    await expect(await page.getByText('Products')).toBeVisible();

    
      // soft asert
//soft aeert will not tetminated the script if any assertion fail
  
    // await page.goto('https://www.saucedemo.com/');
    // await page.waitForTimeout(2000);
    
    // await expect.soft(await page.getByPlaceholder('Username')).toBeVisible();
    // await page.getByPlaceholder('Username').fill('standard_user');
    // await page.waitForTimeout(2000);
  
    // await expect.soft(await page.getByPlaceholder('Password')).toBeHidden();//hard
    // await page.getByPlaceholder('Password').fill('secret_sauce');
    // await page.waitForTimeout(2000);
    
    // await expect.soft(await page.locator('#login-button')).toBeVisible();
    // await page.locator('#login-button').click();
    
    // //Positive assert
    // await expect(await page.getByText('Products')).toBeVisible();

=======

import { test, Page, expect } from "@playwright/test";

test (`verify sauce learn app`,async({page})=>{
    // await page.goto('https://www.saucedemo.com/');
    // await page.waitForTimeout(2000);
    // await page.getByPlaceholder('Username').fill('standard_user');
    // await page.waitForTimeout(2000);
    // await page.getByPlaceholder('Password').fill('secret_sauce');
    // await page.waitForTimeout(2000);
    // await page.locator('#login-button').click();
     
    // //Positive assert
    // await expect(await page.getByText('Products')).toBeVisible();
   
    // //Negative
    // await expect(await page.getByText('sid')).not.toBeVisible();
   
         //hard assert
    await page.goto('https://www.saucedemo.com/');
    await page.waitForTimeout(2000);
    
    await expect(await page.getByPlaceholder('Username')).toBeVisible();
    await page.getByPlaceholder('Username').fill('standard_user');
    await page.waitForTimeout(2000);
  
    await expect(await page.getByPlaceholder('Password')).toBeHidden();//hard
    await page.getByPlaceholder('Password').fill('secret_sauce');
    await page.waitForTimeout(2000);
    
    await expect(await page.locator('#login-button')).toBeVisible();
    await page.locator('#login-button').click();
    
    //Positive assert
    await expect(await page.getByText('Products')).toBeVisible();

    
      // soft asert
//soft aeert will not tetminated the script if any assertion fail
  
    // await page.goto('https://www.saucedemo.com/');
    // await page.waitForTimeout(2000);
    
    // await expect.soft(await page.getByPlaceholder('Username')).toBeVisible();
    // await page.getByPlaceholder('Username').fill('standard_user');
    // await page.waitForTimeout(2000);
  
    // await expect.soft(await page.getByPlaceholder('Password')).toBeHidden();//hard
    // await page.getByPlaceholder('Password').fill('secret_sauce');
    // await page.waitForTimeout(2000);
    
    // await expect.soft(await page.locator('#login-button')).toBeVisible();
    // await page.locator('#login-button').click();
    
    // //Positive assert
    // await expect(await page.getByText('Products')).toBeVisible();

>>>>>>> a68e4fc55e41272f21f1bb906a36159d81dd1f4d
});