const express = require('express')
const app = express()
const apiRoutes = require('./routes')
const {ServerConfig,Logger} = require('./config')
require('dotenv').config()

app.use("/api", apiRoutes);

app.listen(ServerConfig.PORT || 8000, ()=>{
    console.log("Server is running");
    Logger.info("Successfully started the server")
})