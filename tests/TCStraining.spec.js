const {test, expect}=require("@playwright/test")

test('Practice',async({page})=>{
await page.goto("https://www.testmuai.com/selenium-playground/");

await page.locator("//a[text()='Ajax Form Submit']").click();

await page.locator("#title").fill("Smitesh");
await page.locator("#description").fill("Hi !!!! I am Smitesh");
await page.waitForTimeout(2000);
await page.locator("input[value='submit']").click();
await page.waitForTimeout(10000);
const text=await page.locator("//div[text()='Form submitted Successfully!']").textContent();
await page.waitForTimeout(2000);
await console.log(text)
await expect("Form submitted Successfully!",text);

//await page.pause();






})