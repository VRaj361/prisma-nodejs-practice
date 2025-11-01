import { PrismaClient } from "@prisma/client";

const client = new PrismaClient();

async function createUser() {
    await client.user.create({
        data: {
            firstName: 'vrj',
            lastName: 'pat',
            password: 'fasf',
            username: 'fdasjhkjf'
        }
    })
}

async function getUser() {
    const user = await client.user.findFirst({
        where:{
            id: 1
        }
    })
    console.log('in user get--->', user)
}

async function updateUser() {
    const user = await client.user.update({
        where: {username: 'fdasjhkjf'},
        data :{
            password:'fafd'
        }
    })
    console.log('in user update--->', user)
}

async function createTodo() {
    await client.todo.create({
        data: {
            title:'abcd1',
            // description: 'fda',// applied null value allowed in schema.prisma
            done: false,
            userId: 1
        }
    })
}

async function getTodo() {
    const todo = await client.todo.findMany({
        where: {
            userId: 1
        }, 
        select: {
            title: true,
            description: true
        }
    })
    console.log(todo)
}

async function getTodoWithUser() {
    const todo = await client.todo.findMany({
        where: {
            title: 'abcd'
        }, 
        select: {
            user: true
        }
    })
    console.log(todo)
}

getUser()

