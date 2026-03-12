
let users = [
    {
        id: 1,
        name: "kurt"
    },
    {
        id: 2,
        name: "nico"
    }
]

const userController = {}

userController.getAll = (req, res) => {
    res.status(200).send(users)
}

userController.findById = (req, res) => {
    const { id } = req.params
    const user = users.find((user) => user.id === parseInt(id))

    res.status(200).send(user)
}

userController.create = (req, res) => {
    const newUser = req.body
    users.push(newUser)

    res.status(201).send(`User has been created`)
}

userController.update = (req, res) => {
    const id = req.params.id
    const { name } = req.body
    const user = users.find((user) => user.id === parseInt(id))

    if (name) user.name = name

    res.status(200).send(`User updated. ID: ${id}`)
}

userController.delete = (req, res) => {
    const id = req.params.id
    users = users.filter((user) => user.id !== parseInt(id))

    res.status(200).send(`User deleted. ID: ${id}`)
}

export default userController