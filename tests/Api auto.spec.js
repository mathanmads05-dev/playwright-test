   
   import{test , expect} from "@playwright/test"

     test(" GET ALL USERS USING GET  Request" , async({request})=>{

      const response = await request.get('https://dummyjson.com/users')

      let body = await response.json()
      console.log(body)

    //   STATUS CODE VALIDATION

      const statuscode = response.status()
      console.log(statuscode)
      
      if (statuscode === 200){
        console.log("succesfull")
      }else{
        console.log("unsuccesfull")
      }
      
      await expect(statuscode).toBe(200)
     
      
   })  

   
   let token
   test.only("LOGIN WITH CREDENTIALS using POST request" , async ({request})=>{

       const response = await request.post("https://dummyjson.com/user/login" , {

        data : {
            "username": "emilys",
            "password": "emilyspass"
        } ,
        headers : {
            "Content-Type" : "application/json"
        }

       })

       const body = await response.json()
       console.log(await body)

       await expect(response.status()).toBe(200)
        token = await body.accessToken
   })