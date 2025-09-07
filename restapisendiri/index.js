const express = require("express")
const app = express()
app.use(express.json())
const dotenv = require("dotenv")
dotenv.config()
const controller = require("./users/controller")
const cors = require("cors")

const PORT = process.env.PORT
app.use(cors())
app.use("/users", controller)

app.listen(PORT, () => {
    console.log("Server Berjalan di Port:"+PORT)
})
