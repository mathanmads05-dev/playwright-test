//  HANDLING DATE PICKER

import {test , expect} from "@playwright/test"

  test ( "Handling date picker" , async function({page}){

    // APPROACH 1
    
    //  BROWSER LAUNCH
    await page.goto("https://testautomationpractice.blogspot.com/")

    await page.locator('[id="datepicker"]').scrollIntoViewIfNeeded({timeout:2000})

    await page.locator('[id="datepicker"]').fill('03/03/2026')
    await page.waitForTimeout(2000)


    //  APPROACH 2

    await page.locator('[id="txtDate"]').click()

    let selecteddate  ="10"
    let selectedmonth ="september"
    let selectedyear ="2028"

    while(true){
       
       await page.locator('[class="ui-datepicker-month"]').textContent()
       await page.locator('[class="ui-datepicker-year"]').innerText()

      if(currentmonth == selectedmonth && currentyear === selectedyear){
        break
      }

      await page.locator("//span[text()='Next']")



    }
    



  })
    
  