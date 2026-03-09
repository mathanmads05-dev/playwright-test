
//Single DropDown

import{test, expect} from "@playwright/test"
test('Single Dropdown', async function({page}){

    //Launch browser
    await page.goto('https://testautomationpractice.blogspot.com/')
    await page.waitForTimeout(2000)

    //Single DropDown
    //Visible 
    await page.locator('[id="country"]').scrollIntoViewIfNeeded()
    await page.locator('[id="country"]').selectOption('Canada')
    await page.waitForTimeout(2000)
    
    //Label
    await page.locator('[id="country"]').selectOption({label: 'France'})
    await page.waitForTimeout(2000)

    //Value
    await page.locator('[id="country"]').selectOption({value: 'brazil'})
    await page.waitForTimeout(2000)

    //Index
    await page.locator('[id="country"]').selectOption({index: 5})
    await page.waitForTimeout(2000)

    //Assertion
    await expect(page.locator('[id="country"]')).toHaveCount(10)
    // await expect((await page.$$('[id="country"] option')).length).toBe(10)


})

//Multiple Dropdown

test.only('Multiple Dropdown', async function({page}){

    //Launch browser
    await page.goto('https://testautomationpractice.blogspot.com/')
    await page.waitForTimeout(2000)
   
    
    //SCROLL
    await page.locator('[id="colors"]').scrollIntoViewIfNeeded()
    await page.waitForTimeout(2000)

    // await page.evaluate(()=>{    // APPROACH 2 FOR SCROLL
    //     window.scrollBy(0,200)
    // })

    await page.locator('[id="colors"]').selectOption(['Red', 'Blue', 'Yellow'])
    await page.waitForTimeout(2000)
    
    //De seelect
    await page.locator('[id="colors"]').selectOption([])
    await page.waitForTimeout(2000)

    //Label, Value/ Index
    await page.locator('[id="colors"]').selectOption([{label:'Yellow'}, {value: 'white'}, {index: 4}])
    await page.waitForTimeout(2000)

    //Assertion
    await expect(await page.locator('[id="colors"]>option')).toHaveCount(7)       // APPRAOCH 1
    // await expect((await page.$$('[id="colors"] option')).length).toBe(7)       // APPRAOCH 2
    
})

