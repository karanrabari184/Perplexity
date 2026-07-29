const mongoose = require("mongoose")

function ConnectTODb(){
    mongoose.connect(process.env.Mongo_Uri)
    .then(()=>{
        console.log("Database Connected!");
        
    })
}

module.exports = ConnectTODb
