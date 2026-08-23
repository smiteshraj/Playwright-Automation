const {test,expect}=require("@playwright/test");

test('Practise',async({page})=>{
    await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
    await page.locator("#userEmail").fill("smitudu@gmail.com");
    await page.locator("#userPassword").fill("Smitesh@99");
    await page.locator("#login").click();
    const title=await page.title();
    console.log(title);
    console.log("smiteshhhhhhhhhhh")

    if(title=="Let's Shop"){
        console.log("Login Successfully")
    }else{
        console.log("Login UnSuccessfully")
    }
    await page.waitForLoadState('networkidle');
    const loc= page.locator(".card-body");
     
    const all=await page.locator(".card-body").allTextContents();
   
    for(let i=0;i<all.length;i++){
        console.log(all[i]);
        if(await loc.nth(i).locator("b").textContent()==="ZARA COAT 3"){
            console.log("kar na ")
            await loc.nth(i).locator("text= Add To Cart").click();
            break;
        }
    }

    await page.locator("[routerlink='/dashboard/cart']").click();
    await page.pause()












}

)