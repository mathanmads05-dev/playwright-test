
import{test, expect} from "@playwright/test"
test('Handling DatePicker', async function ({page}){

    //Launch browser
    await page.goto('https://testautomationpractice.blogspot.com/')
    await page.waitForTimeout(2000)
    
    //Over all      // directly fill

    await page.locator('[id="datepicker"]').scrollIntoViewIfNeeded()
    // await page.locator('[id="datepicker"]').fill('10/02/2025')
    await page.waitForTimeout(2000)
    
    //Month and Year    // automated

    let selecteddate = "20"
    let selectedmonth = "July"
    let selectedyear = "2029"

    let currentMonth = await page.locator('[class="ui-datepicker-month"]').textContent()
    let currentYear = await page.locator('[class="ui-datepicker-year"]').textContent()

    while(true){
         if(currentMonth == selectedmonth && currentYear == selectedyear){
            break
         }
      await page.locator('[class="ui-icon ui-icon-circle-triangle-e"]').click()  
         
    }
    await page.waitForTimeout(2000)




})