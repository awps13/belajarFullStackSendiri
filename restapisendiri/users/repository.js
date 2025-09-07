const prisma = require("../db/index");

const getAllUser = async() => {
  user = await prisma.users.findMany();
  return user;
};

const getOneUserById = async (id) => {
  const user = await prisma.users.findUnique({
    where: id,
  });
  return user
};

const deleteUser = async (id)=> {
    const user = await prisma.users.delete({
        where: {id:id}
    });
    return user
}

const userEdit = async(id, userData) => {
    const user = await prisma.users.update({
        where: {id:id},
        data: {
            username: userData.username,
            email: userData.email,
            password: userData.password
        }
    })
    return user
}

const uploadUser = async(userData) => {
  const user = await prisma.users.create({
    data: {
      username: userData.username,
      email: userData.email,
      password: userData.password
    }
  })
  return user
}

module.exports = { getAllUser, getOneUserById, deleteUser, userEdit, uploadUser };
