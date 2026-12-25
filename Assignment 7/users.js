const mysql = require('mysql2/promise')
const dotenv = require('dotenv')

dotenv.config()

const db = mysql.createPool({
            host:process.env.DB_HOST,
            port:process.env.DB_PORT || 3306,
            user:process.env.DB_USER,
            password:process.env.DB_PASSWORD,
            database:process.env.DB_NAME,
            connectionLimit:10,
            waitForConnections:true
        })

async function getAllUsers(){
    try{
        const [rows] = await db.execute("SELECT * FROM USERS")
        console.log(rows)
    } catch(err){
        console.log(err)
    }
}

async function getUserById(userId){
    try{
        const sql = "SELECT * FROM USERS WHERE user_id = ?"
        const [rows] = await db.execute(sql,[userId])
        console.log(rows)
    } catch(err){
        console.log(err)
    }
}

async function getUserByEmail(email) {

    try{
        const sql = "SELECT * FROM USERS WHERE email = ?"
        const rows = await db.execute(sql,[email])
        console.log(rows)
    }catch(err){
        console.log(err)
    }
    
}


async function createUser(name, email, password, phone,
designation, role){
    try{
        const sql = "INSERT INTO USERS(name, email, password, phone,designation, role) VALUES(?,?,?,?,?,?)";
        await db.execute(sql,[name, email, password, phone,designation, role])
    } catch(err){
        console.log(err)
    }
}

async function updateUser(userId, name, phone, designation) {
    try{
        const sql = "UPDATE USERS SET name=?,phone=?,designation=? WHERE user_id = ?"
        const [reslt] = await db.execute(sql,[name,phone,designation,userId])
        return reslt.affectedRows
    } catch(err){
        console.log(err)
    }
}

async function updateUserStatus(userId, status) {
    try{
        const sql = "UPDATE USERS SET status = ? WHERE user_id = ?"
        const [res] = await db.execute(sql,[status,userId])
        return res.affectedRows
    } catch(err){
        console.log(err)
    }
}

async function deleteUser(userId) {
    try{
        const sql = "DELETE FROM USERS WHERE user_id = ?"
        const [res] = await db.execute(sql,[userId])
        return res.affectedRows
    } catch(err){
        console.log(err)
    }
}

async function main() {
    try{
        await getAllUsers()
        console.log("-----------------------------------------------------------------------------")
        console.log("-----------------------------------------------------------------------------")
        await getUserById(101)
        console.log("-----------------------------------------------------------------------------")
        console.log("-----------------------------------------------------------------------------")
        await getUserByEmail('nilesh@gmail.com')
        console.log("-----------------------------------------------------------------------------")
        console.log("-----------------------------------------------------------------------------")
        // await createUser("sejal","sejal@gmail.com","Sejal@123","8956231245","Employee","Staff")
        // console.log("-----------------------------------------------------------------------------")
        // console.log("-----------------------------------------------------------------------------")
        // await createUser("sanskruti","sanskruti@gmail.com","sanskruti@123","7845895623","Employee","Staff")
        const res = await updateUser(103,'Sejal','5689231245','Customer')
        console.log("No. of rows affected after updateUser(): ",res)
        console.log("-----------------------------------------------------------------------------")
        console.log("-----------------------------------------------------------------------------")
        const res1 = await updateUserStatus(104,'active')
        console.log("No. of rows affected after updateUserStatus(): ",res1)

        console.log("-----------------------------------------------------------------------------")
        console.log("-----------------------------------------------------------------------------")

        const res2 = await deleteUser(104)
        console.log("No. of rows affected after deleteUser(): ",res)
        console.log("-----------------------------------------------------------------------------")
        console.log("-----------------------------------------------------------------------------")


    } catch(err) {
        console.log("ERROR: ", err)
    } finally {
        await db.end()
    }
}

main()