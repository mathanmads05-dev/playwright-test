 const {test , expect} = require("@playwright/test")

  test("handling multible dropdown" , async ({page})=>{

    // BROWSER LAUNCH
    await page.goto('https://testautomationpractice.blogspot.com/')
    await page.waitForTimeout(1000) 
      
    // // SCROLL
    await page.locator('[id="colors"]').scrollIntoViewIfNeeded()
    await page.waitForTimeout(1000) 
     
    // SELECT MULTIPLE OPTION

    await page.locator('[id="colors"]').selectOption(["Red" , "Green" ,"Red" , "Green"]) 
    await page.waitForTimeout(1000)    
    
    //  DE - SELECT MULTIPLE OPTION
    await page.locator('[id="colors"]').selectOption([]) 
    await page.waitForTimeout(1000)  
    
    // LABEL , VALUE ,  INDEX

    await page.locator('[id="colors"]').selectOption([{label:'Yellow'}, {value: 'white'}, {index: 4}])
    await page.waitForTimeout(2000)

    // ASSERTIONS
    await expect(await page.locator('[id="colors"]>option')).toHaveCount(7)



 })






//   HANDLING DYNAMIC AND AUTOSUGGEST DROPDOWN

