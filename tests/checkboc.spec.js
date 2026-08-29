const {test,expect}=require("@playwright/test");

test("checkbox select",async({page})=>{

page.goto("https://www.testmuai.com/selenium-playground/");
await page.getByText("Checkbox Demo").click();
await page.getByLabel("Click on check box").click();
const a =page.getByLabel("Click on check box");
await expect(a).toBeChecked;
const text=await page.getByText("Checked!").textContent();

if(text==='Checked!'){
    console.log("Test Case Passed");
}else{
    console.log("failed")
}

//disbaled check box
const b= page.getByLabel(" Option 3");
await expect(b).toBeDisabled;
console.log("Option 3 is disabled.")

await page.getByText("Check All").click();

const c1=page.locator("input[name='option1']");
const c2=page.locator("input[name='option2']");
const c3=page.locator("input[name='option3']");
const c4=page.locator("input[name='option4']");

await expect(c1,c2,c3,c4).toBeChecked();
console.log("all four checkboxes got selected.");


await page .pause()









}
)