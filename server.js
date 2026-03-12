import express from "express"
import userRouter from "./api/user.js"

const app = express()
const port = 8000

app.use(express.json())
app.use("/user", userRouter)

app.listen(8000, () => {
    console.log(`App running in port: ${port}.`)
})