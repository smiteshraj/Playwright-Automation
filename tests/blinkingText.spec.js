const {test, expect}=require('@playwright/test');

test('Blinking Text', async({page})=>{
    await page.goto('https://rahulshettyacademy.com/loginpagePractise/');
    const title=await page.title();
    console.log(title);
const blink=page.locator("[href*='documents-request']");
    await expect(blink).toHaveAttribute('class','blinkingText');
})

test.only('child window',async({browser})=>{
const context=await browser.newContext();
const page=await context.newPage()
await page.goto('https://rahulshettyacademy.com/loginpagePractise/')
const docLink=page.locator('[href*=documents-request]')
const [page2]=await Promise.all(
[context.waitForEvent('page'),
await docLink.click(),
]
)
const text= await page2.locator("[href*='mail']").textContent();
const text1=text.split('@');
console.log(text1[1].split('.')[0]);
//console.log(text)
await page.locator("#username").fill(text1[1].split('.')[0]);
await page.locator("#password").fill('Learning@830$3mK2');
await page.locator("[value='user']+span").click();
await expect(page.locator("[value='user']+span")).toBeChecked();
const a=await page.locator("[value='user']+span").isChecked();
console.log(a)
const dd=page.locator(".form-group select");
await page.locator("#okayBtn").click()
await dd.selectOption('consult')
const t=await page.locator("[href='#']").textContent();
await console.log(t)
await page.locator("[type='checkbox']").check()
await page.locator("#signInBtn").click()




})