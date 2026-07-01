import express from "express"
import dotenv from "dotenv"
import cookieParser from "cookie-parser"
import {userDB} from "./utils/db.js"
import {authRouter } from  "./routes/auth-routes.js"

const app = express()
dotenv.config()

const PORT = process.env.PORT;

await userDB()

// handle middleware
app.use(express.json())
app.use(cookieParser())
app.use(authRouter)




app.listen( PORT , () =>{
  console.log(`Server running on address http://localhost:${PORT}`)
})








