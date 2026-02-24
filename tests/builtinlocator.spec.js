  
  import {test , expect } from '@playwright/test'
    test ( "handling builtin locators" , async function ({page}){

        // BROWSER LAUNCH 

        await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
        await page.waitForTimeout(2000)

        // ALT TEXT                                          // LOGO
        let orangelogo = await page.getByAltText('company-branding')
        await expect(orangelogo).toBeVisible()

        // PLACEHOLDER      
        await page.getByPlaceholder('username').fill('Admin')
         await page.waitForTimeout(2000)
 
        await page.getByPlaceholder('password').fill('admin123')
         await page.waitForTimeout(2000)

        // ROLE                                            // LOGIN 
        await page.getByRole('button' , {name : " Login "}).click()
         await page.waitForTimeout(2000)
        // //  assertion 
        // let username = await page.locator('[class="oxd-userdropdown-name"]').textContent()
        // console/log(username)

        // // TEXT 
        // await expect(page.getByText(username)).toBeVisible()

        // // LABEL
        // await expect(page.getByLabel(sidepanel)).toBeVisible()

        // // TITLE
        await page.getByTitle('help').click()
        await page.waitForTimeout(2000)

        // TEST ID 
        // playwright.dev

        
    })
        
    