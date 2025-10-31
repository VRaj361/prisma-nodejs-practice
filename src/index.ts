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

createUser()


