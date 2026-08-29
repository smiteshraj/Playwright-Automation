const {test,expect}=require("@playwright/test");
test("hover check",async({page})=>{
await page.goto("https://www.testmuai.com/selenium-playground/hover-demo/");
await page.waitForTimeout(2000);
await page.locator("//div[text()='Hover Me']").hover();

await page.pause();



})