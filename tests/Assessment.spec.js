 import {test , expect} from "@playwright/test"

   test (" handling login page" , async function({page}){

        // BROWSER LAUNCH
        await page.goto("https://www.demoblaze.com/index.html")
        await page.waitForTimeout(2000)

        // ASSERTIONS
        await expect(page).toHaveTitle("STORE")
        await expect(page).toHaveURL("https://www.demoblaze.com/index.html")

        let pagetitle = await page.title()
        console.log(pagetitle)

        let pageURL = await page.url()
        console.log(pageURL)

       // LOGIN
        await page.locator('[id="login2"]').click()
        await page.waitForTimeout(2000)

       //  HANDLING LOGIN PAGE
        await page.locator('[id="loginusername"]').fill("pavenoll")
        await page.waitForTimeout(2000)

        await page.locator('[id="loginpassword"]').fill("test@123")
        await page.waitForTimeout(2000)

        await page.locator('//button[@onclick="logIn()"]').click()
        await page.waitForTimeout(2000)


      //  LOGOUT ASSERTIONS
        await expect(page.locator('[id="logout2"]')).toBeVisible()

     // PRINT ALL PRODUCTS NAMELIST - SELECT LAPTOP OPTIONS FROM CATEGORIES

        let productlist = await page.$$('//div[@id="tbodyid"]//h4')

      for (const element of productlist) {
        let text = await element.textContent()
        console.log(text)
        
      }

      await page.locator("//a[text()='Laptops']").click()
      await page.waitForTimeout(2000)

     // SELECT ANY ONE PRODUCT AND ADD TO CART
      await page.locator("//a[text()='Dell i7 8gb']").click()
      await page.waitForTimeout(2000)

      await page.locator("//a[text()='Add to cart']").click()
      await page.waitForTimeout(2000)

     //  GO TO CART OPTION THEN DELETE THE PRODUCT
      await page.locator('//a[text()="Cart"]').click()
      await page.waitForTimeout(2000)

      await page.locator("//a[text()='Delete']").click()
      await page.waitForTimeout(2000)

     //   LOGOUT THE PAGE
      await page.locator('[id="logout2"]').click()
      await page.waitForTimeout(2000)



     })

    
 