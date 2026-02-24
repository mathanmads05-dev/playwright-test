//  import{test , expect} from "@playwright/test"
//    test (" Handling radio & checkboxes " , async function ({page}){
      
//       //BROWSER LAUNCH
//       await page.goto('https://testautomationpractice.blogspot.com/')
//       await page.waitForTimeout(2000)

      // SCROLL       APPRAOCH 1
      // await page.locator('[for="days"]').scrollIntoViewIfNeeded()
      // await page.waitForTimeout(2000)    
    
    

    // // SCROLL   APPRAOCH 2
    //   await page.$eval(()=>{
    //     window.scroll(0,500)
    //   })

    // // RADIO BUTTON   ( APPRAOCH 1)
    //  await page.locator("//label[text()='Female']").click()
    // //  await expect(page.locator("//label[text()='Female']")).toBeChecked()
    //  await page.waitForTimeout(1000) 

    //  2 
    //  await page.locator('[id="male"]').check()
    //  await expect(await page.locator('[id="male"]').isChecked()).not.toBefalsy()
    //  await page.waitForTimeout(1000) 

    // // SINGLE CHECK BOX
    //  await page.locator("[id='sunday']").click()
    //  await page.waitForTimeout(1000) 

    // // MULTIBLE CHECK BOX
    //  let multichecks =[
    //      page.locator("[id='tuesday']") , page.locator('#thursday') , page.locator('[id="saturday"]')
    //      , page.locator("[id='sunday']")
    //  ]
    //  // SELECT MULTIBLE CHECK BOX
    //   for(const element of multichecks){
    //   await element.check()
    //   await expect(element).toBeChecked()
    //   await page.waitForTimeout(1000) 
    //  }

    // //  DE - SELECT MULTIBLE CHECK BOX
    //   for(const element of multichecks){
    //   await element.uncheck()
    //   await expect(element).not.toBeChecked()
    //   await page.waitForTimeout(1000) 
    //  }

    // })






    //  SINGLE DROPDOWN
    
    test.only("Handling Single DropDown" , async ({page})=>{

      // BROWSER LAUNCH
      await page.goto('https://testautomationpractice.blogspot.com/')
      
      // visible text
      await page.locator('[id="country"]').selectOption("india")
      await page.waitForTimeout(1000) 
     
    })



    
     
    


    