import express from "express"
import UserModel from "../models/User.js"

const userRouter = express.Router()

let users = [
    {
        id: 1,
        name: "kurt"
    },
    {
        id: 2,
        name: "shelly"
    }
]

// List all users
userRouter.get("/", async (req, res) => {
    const users = await UserModel.findAll()
    res.status(200).send(users)
})

// Find user
userRouter.get("/:id", async (req, res) => {
    const { id } = req.params
    const user = users.find(user => user.id == id)
    // const user = await UserModel.findOne(id)
    
    res.status(200).send(user)
})

// Create new user
userRouter.post("/", (req, res) => {
    const newUser = req.body
    users.push(newUser)

    res.status(201).send(`New user created. ID: ${newUser.id}`)
})

userRouter.put('/:id', (req, res) => {
    const { name } = req.body
    const userId = parseInt(req.params.id)
    const user = users.find((user) => user.id === userId)

    if (name) user.name = name

    res.status(201).send(`User updated. ID: ${userId}`)
})

userRouter.delete('/:id', (req, res) => {
    const userId = parseInt(req.params.id)
    users = users.filter((user) => user.id !== userId)

    res.status(201).send(`User deleted. ID: ${userId}`)
})

export default userRouter
