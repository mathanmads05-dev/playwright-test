 import {test , expect} from "@playwright/test"

   test("handling mouse hover" , async function({page}){

    //  browser launch
    await page.goto('https://testautomationpractice.blogspot.com/')

    // scroll
    await page.locator('[class="dropdown"]').scrollIntoViewIfNeeded()
    await page.waitForTimeout(2000)

    // point
    await page.locator('[class="dropdown"]').hover()
    await page.waitForTimeout(2000)

    // laptop 
    await page.locator("a:has-text('Laptops')").click()
    await page.waitForTimeout(2000)

   })

    
    
     
    
    test.only("handling double click" , async function({page}){
        
    

        // browser launch
        await page.goto('https://testautomationpractice.blogspot.com/')
        await page.waitForTimeout(2000)
        
        // clear the text from field
        await page.locator('[id="field1"]').clear()
        await page.waitForTimeout(2000)

        // fill the text into field1
        await page.locator('[id="field1"]').fill('maddy')
        await page.waitForTimeout(2000)

        // double click
        await page.locator("//button[text()='Copy Text']").dblclick()
        await page.waitForTimeout(2000)



    })
        
    
 

    













    
   

