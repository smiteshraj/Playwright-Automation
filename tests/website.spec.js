const {test}=require ("@playwright/test")

test('Day 2',async ({page})=>{

// const context=await browser.newContest()
// const page=context.newPage();

await page.goto("https://rahulshettyacademy.com/client/#/auth/register");
await page.locator("//a[text()='Register']").click()
await page.locator("#firstName").fill("smitesh")
await page.locator("#lastName").fill("raj")
await page.locator("#userEmail").fill("smitudu@gmail.com")
await page.locator("#userMobile").fill('1234567890')
const dd= page.locator("select.custom-select")
await dd.selectOption("3: Engineer");
await page.locator("input[value='Male']").click()
await page.locator("#userPassword").fill("Smitesh@99");
await page.locator("#confirmPassword").fill("Smitesh@99");
await page.locator("[type='checkbox']").click();
await page.locator("#login").click()
const text=await page.locator("//h1[text()='Account Created Successfully']").textContent()

if(text.trim()==='Account Created Successfully'){
    console.log("Login SuccessFul")
}else{
    console.log("Login UnSuccessFul")
}


await page.waitForTimeout(5000);



})