const{test,expect}=require("@playwright/test");
const { only } = require("node:test");

test("Drop Downs",async({page})=>{

await page.goto("https://www.testmuai.com/selenium-playground/select-dropdown-demo/");
const title=await page.title();
console.log(title);

await expect(page).toHaveTitle("Selenium Grid Online | Run Selenium Test On Cloud");
const select= page.locator("#select-demo");
await select.getByRole('option',{name:'Monday'}).click();
await page.waitForTimeout(2000);

const mul= page.locator("#multi-select");
await mul.scrollIntoViewIfNeeded();

await mul.selectOption({value: "Florida"});

//await mul.getByRole('option',{name:'Florida'}).click();
await page.locator("#printMe").click();


console.log(await mul.count());
await page.pause();

})


test.only("other drop down",async({page})=>{

await page.goto("https://practice.expandtesting.com/dropdown");

// number of drop downs
const dd=page.locator("select");
const c=await dd.count();
console.log(c);

const country=page.locator("#country");

const a= await country.locator("option").allTextContents();
console.log(await a.length);
for(let as of a){
    console.log(as);
}

for(let i=0;i<a.length;i++){
    if(a[i]==="Ghana"){
        console.log("matched");
        break;
    }
    
}

await country.selectOption("Ghana");



//////

})



