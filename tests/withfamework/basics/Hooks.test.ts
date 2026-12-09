//<<<<<<< HEAD

import { test,Page } from "@playwright/test";

test (`verify test 1`,async({page})=>{
    console.log('test 1');
    
});
test (`verify test 2`,async({page})=>{
    console.log('test 2');
    
});

test.beforeEach(async()=>{
    console.log("Before every test case");
    
});
test.afterEach(async({page},testInfo)=>{
    console.log("after every test case");
    console.log(testInfo.title);
    console.log(testInfo.status);
    console.log(testInfo.duration);
});
test.beforeAll(async()=>{
    console.log("Before all test case");
    
});
test.afterAll(async()=>{
    console.log("after all test case");
    
});
//=======



test (`verify test 1`,async({page})=>{
    console.log('test 1');
    
});
test (`verify test 2`,async({page})=>{
    console.log('test 2');
    
});

test.beforeEach(async()=>{
    console.log("Before every test case");
    
});
test.afterEach(async({page},testInfo)=>{
    console.log("after every test case");
    console.log(testInfo.title);
    console.log(testInfo.status);
    console.log(testInfo.duration);
});
test.beforeAll(async()=>{
    console.log("Before all test case");
    
});
test.afterAll(async()=>{
    console.log("after all test case");
    
});
//>>>>>>> a68e4fc55e41272f21f1bb906a36159d81dd1f4d
