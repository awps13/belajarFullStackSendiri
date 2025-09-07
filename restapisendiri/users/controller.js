const express = require("express")
const router = express.Router()
const {PrismaClient} = require("../generated/prisma") 
const { getUser, getUserById, newUser, deleteUser, deleteUserById, updateUser } = require("./service")
const prisma = new PrismaClient()

router.get("/", async(req,res) => {
    const users = await getUser()
    res.send({users, message: "get users success"}) 
})

router.get("/:id", async(req, res) => {
    const userId = parseInt(req.params.id)
    const users = await getUserById({id:userId})
    res.send({
        users: users,
        message: "get user by id success"
    })
})

router.post("/", async (req,res) => {
    const data = req.body
    const user = await newUser(data)
    res.send({
        data: user,
        message: "Create user success"
    })  
})

router.delete("/:id", async(req,res) => {
    const userId = parseInt(req.params.id)
    const deleteUser = await deleteUserById(userId)
    res.send({message: "Delete user success"})
})

router.patch("/:id", async(req,res) => {
    const userId = parseInt(req.params.id)
    const userData = req.body
    const editUser = await updateUser(userId, userData)
    res.send({
        update: editUser, message: "Update user success"
    })
})

router.put("/:id", async (req, res) => {
    const userId = parseInt(req.params.id)
    const userData = req.body
    if(!(userData.username && userData.email && userData.password)) {
        throw Error,
        res.status(400).send({
            message: "insert the all fields"
        })
    }
    const editUser = await updateUser(userId, userData)
   
    res.status(201).send({
        data: editUser,
        message: "Edit user success"
    })
})

module.exports = router