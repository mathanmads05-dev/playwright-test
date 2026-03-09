import{test, expect} from "@playwright/test"
test('Handling Alerts', async function({page}){

    //Launch browser
    await page.goto('https://testautomationpractice.blogspot.com/')
    await page.waitForTimeout(2000)

    //  scroll
    await page.locator('[id="alertBtn"]').scrollIntoViewIfNeeded({timeout:2000})


    // 1 .Simple Alert
    
   //events 
    await page.on('dialog', async (a) => {
          await expect(a.type()).toEqual('alert')
          await expect(a.message()).toEqual('I am an alert box!')
          await page.waitForTimeout(2000)


         await a.accept()
    })

    await page.locator('[id="alertBtn"]').click()
    await page.waitForTimeout(2000)

})


  //2.Confirmation Alert

    test('Handling confirmation alert', async function({page}){

       await page.goto('https://testautomationpractice.blogspot.com/')
       await page.waitForTimeout(2000)

    //  scroll

       await page.locator('[id="alertBtn"]').scrollIntoViewIfNeeded({timeout:2000})
    // events

        await page.once('dialog' , async(b)=>{
        await expect(b.type()).toEqual('confirm')
        await expect(b.message()).toEqual('Press a button!')
        await page.waitForTimeout(2000)
        await b.dismiss()


    })

        await page.locator('[id="confirmBtn"]').click()
        await page.waitForTimeout(2000)
})

   
    //Prompt Alert

    test('Handling prompt', async function({page}){

       await page.goto('https://testautomationpractice.blogspot.com/')
       await page.waitForTimeout(2000)

       await page.locator('[id="alertBtn"]').scrollIntoViewIfNeeded({timeout:2000})

    //     events

      await page.once("dialog",async(c)=>{
        await expect(c.type()).toEqual('prompt')
        await expect(c.message()).toContain('Please enter your name:')
        await expect(c.defaultValue()).toContain('Harry Potter')
        await page.waitForTimeout(2000)
        await c.accept('mathanmaddy')

      })

      await page.locator('[id="promptBtn"]').click()
      await page.waitForTimeout(2000)






    })


    







