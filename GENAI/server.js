const app=require("./src/app")
require("dotenv").config()
const connectToDB =require("./src/config/database")

connectToDB()

app.listen(3000,()=>{
    console.log("Server is running at PORT 3000...")
})