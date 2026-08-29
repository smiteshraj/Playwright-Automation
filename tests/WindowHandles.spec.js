const{test,expect}=require("@playwright/test");
test("Window Handles",async({browser})=>{
    const context=await browser.newContext();
    const page=await context.newPage();
    await page.goto("https://www.way2automation.com/practicesite/#windows");
    
    
    const [newPage]=await Promise.all([
        context.waitForEvent("page"),
        page.getByText("Open New Tab Link").click()

    ]);

    await newPage.waitForLoadState();
    console.log(await page.title());
    const tit=await newPage.title();
    console.log(tit)

    const par=await page.getByText("Open a child tab or popup and switch back to the parent window.").textContent();
    console.log(par);

    const ch=await newPage.getByText("This is a child browsing context for window switching practice.").textContent();
    console.log(ch)
    const p=context.pages();
    console.log(p.length);
    await newPage.bringToFront();

    await page.pause()
})

test.only("Window pop up",async({browser})=>{
    const context=await browser.newContext();
    const page=await context.newPage();
    await page.goto("https://www.way2automation.com/practicesite/#windows");

    const [newPage]=await Promise.all([
        context.waitForEvent("page"),
        await page.getByTestId("new-window-button").click()
    ])

    await newPage.waitForLoadState();

    const text=await newPage.getByTestId("new-window-message").textContent();
    console.log(text);

    await newPage.getByText("Close Window").click();

    await page.pause();
})