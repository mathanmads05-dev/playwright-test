 import{test} from "@playwright/test"

  import{data1} from "../testdats/testdatajson.json"
 

      test("reading the data from JSON", async function({page}){

      await page.goto("https://www.demoblaze.com/")

      await page.locator('[id="login2"]').click()

      await page.locator('[id="loginusername"]').fill(data1.username)

      await page.locator('[id="loginpassword"]').fill(data1.password)


      await page.locator('[onclick="logIn()"]').click()






    })