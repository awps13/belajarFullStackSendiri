const prisma = require("../db/index")
const cliPrisma = require("./repository")

const getUser = async () => {
    const user = await cliPrisma.getAllUser()
    return user
}

const getUserById = async(id) => {
    const user = await cliPrisma.getOneUserById(id)
    return user
}

const newUser = async(dataUser) => {
    const user = await cliPrisma.uploadUser(dataUser)
    return user
}

const deleteUserById = async(id) => {
    const user = await cliPrisma.deleteUser(id)
    return user
}

const updateUser = async (id, dataUser) => {
    const editUser = await cliPrisma.userEdit(id, dataUser)
    return editUser
}
module.exports = {getUser, getUserById, newUser, deleteUserById, updateUser}