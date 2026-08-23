const {test}=require('@playwright/test');

test.only('First Playwright test',async({browser})=>

{
 
const context=await browser.newContext()

const page=await context.newPage()
await page.goto("https://rahulshettyacademy.com/loginpagePractise/")
var a=await page.title()
console.log(a)
await page.locator("#username").fill("smitesh");
await page.locator("#password").fill("such");
await page.locator("#terms").click();
await page.locator("#signInBtn").click();
var b=await page.locator("div[class='alert alert-danger col-md-12']").textContent();

if(b.trim()=="Incorrect username/password."){
    console.log("Username password Incorrect")
}else{
    console.log("No Errors")
}
var username=await page.locator("//i[text()='rahulshettyacademy']").textContent();
var pass=await page.locator("//i[text()='Learning@830$3mK2']").textContent();
await page.locator("#username").fill(username);
await page.locator("#password").fill(pass);
await page.locator("#signInBtn").click();
await page.waitForTimeout(10000);


});
