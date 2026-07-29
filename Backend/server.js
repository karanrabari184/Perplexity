require("dotenv").config()
const app = require("./src/app")
const DB = require('./src/config/Database')
DB()

app.listen(3000,()=>{
    console.log("Server Is Running On Port 3000");    
})

