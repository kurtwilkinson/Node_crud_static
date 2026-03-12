import express from "express"
import userController from "../controller/user.js"

const router = express.Router()

router.get("/users", userController.getAll)
router.get("/user/:id", userController.findById)
router.put("/user/:id", userController.update)
router.delete("/user/:id", userController.delete)

export default router
