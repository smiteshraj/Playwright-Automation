const {test,expect}=require("@playwright/test");

test("Get By Role",async({page})=>{

    await page.goto("https://testautomationpractice.blogspot.com/p/playwrightpractice.html");
   await page.getByRole('textbox', { name: 'Username' }).fill('smitesh');
   const text= await page.getByRole('alert').textContent();
   await page.getByRole('checkbox',{name:' Accept terms                '}).check();
   console.log(text); 

   await expect(page.getByRole('checkbox',{name:' Accept terms                '})).toBeChecked();
   await page.pause();
}
)

test("Get By Text",async({page})=>{
    await page.goto("https://testautomationpractice.blogspot.com/p/playwrightpractice.html");
    const text2 =await page.getByText('List item 1').textContent();
    console.log(text2);
    await page.getByText('link',{exact:'true'}).click();
    await page.pause();
})

test("GetByLabel",async({page})=>{
     await page.goto("https://testautomationpractice.blogspot.com/p/playwrightpractice.html");
    await page.getByLabel('Email Address:').fill('test@gmail.com');
    await page.getByLabel('                Password:                ').fill('smiteshra');
    await page.getByLabel('Your Age:').fill('28');
    await page.getByLabel('radio',{name:'shipping'}).click();
    await page.pause();
})

test("GetByPlaceholder",async({page})=>{
await page.goto("https://testautomationpractice.blogspot.com/p/playwrightpractice.html");
await page.getByPlaceholder("Enter your full name").fill("Smitesh Raj");
await page.getByPlaceholder("Phone number (xxx-xxx-xxxx)").fill("987654321");
await page.getByPlaceholder("Type your message here...").fill("Hey!!!");
await page.pause();
})

test("Get By Title",async({page})=>{
    await page.goto("https://testautomationpractice.blogspot.com/p/playwrightpractice.html");
    await page.getByTitle("Home page link").hover();
    await page.pause();
})

test.only("Get By Test ID",async({page})=>{
    await page.goto("https://testautomationpractice.blogspot.com/p/playwrightpractice.html");
    const text=await page.getByTestId("profile-email").textContent();
    console.log(text);
})