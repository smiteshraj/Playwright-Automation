const{test,expect}=require("@playwright/test");

test("Bring to Front",async({browser})=>{
const context=await browser.newContext();
const page1=await context.newPage();

await page1.goto("https://www.way2automation.com/practicesite/#windows");

const page2=await context.newPage();
await page2.goto("https://www.testmuai.com/selenium-playground/");

await page1.bringToFront();

 await page2.pause();
})

