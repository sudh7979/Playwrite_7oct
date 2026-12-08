
import { test,Page } from "@playwright/test";

test (`verify test 1 @smoke`,async({page})=>{
    console.log('test 1');
    
});
test (`verify test  2 @sanity`,async({page})=>{
    console.log('test 2');
    
});
test (`verify test 3`,{tag:['@smoke','@regression']},async({page})=>{
    console.log('test 3');
    
});
test (`verify test 4`,async({page})=>{
    console.log('test 4');
    
});
    
             //test decribed

 test.describe(`verify login functinality @sid`,()=>{

    test(`verify login pass`,async({page})=>{
        console.log("verify login pass");
        
    });
    test(`verify login usermane`,async({page})=>{
        console.log("verify login uesrname");
        
    });
    test(`verify login button`,async({page})=>{
        console.log("verify login button");
        
    });


 })   