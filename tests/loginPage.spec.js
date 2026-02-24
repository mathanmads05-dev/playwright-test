 
 import{test,expect} from "@playwright/test"
  test('Handling loginpage', async function({page}){
  

        //Launch browser
        await page.goto('https://www.demoblaze.com/') 
        await page.waitForTimeout(2000)
        
        //Login
        await page.locator('//a[text()="Log in"]').click()
        await page.waitForTimeout(2000)
        
        //Username
        await page.locator('[id="loginusername"]').fill('maddy@123')
        await page.waitForTimeout(2000)

        //Password
        await page.locator('[id="loginpassword"]').fill('8778299089')
        await page.waitForTimeout(2000)

        //Click
        await page.locator('//button[@onclick="logIn()"]').click()
        await page.waitForTimeout(2000)

        let pageTitle = await page.title()
        console.log(pageTitle)
          
        let pageURL = await page.url()
        console.log(pageURL)


        //Assertion
        // await expect(page).toHaveTitle('STORE')                               //Title
        // await expect(page).toHaveURL('https://www.demoblaze.com/')            //URL
        // await expect(page.locator('[id="nameofuser"]')).toBeVisible()     // Welcome maddy@!23
        // await expect(page.locator('//a[@id="nava"]//img')).toBeVisible()   //Demoblaze image

        // let madhan = await page.locator('//button[@onclick="logIn()"]').textContent()
        // console.log(madhan.trim())

        // // let multiple = await page.$$('//div[@id="tbodyid"]//div//div//div//h4/a')
        // let multiple = await page.$$('//div[@id="tbodyid"]//h4')
        // for (const element of multiple) {
        //   let text = await element.textContent()
        //   console.log(text.trim())
        // }
         

        })
       
        


        
  


  
