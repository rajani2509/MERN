const mysql = require("mysql2/promise")
const dotenv = require("dotenv")

dotenv.config()

const db = mysql.createPool({
    host: process.env.DB_HOST,
    port: process.env.DB_PORT || 3306,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    connectionLimit: 10,
    waitForConnections: true
})

// 1. Get all users
async function getAllUsers() {
    try {
        const sql = "SELECT * FROM user"
        const [rows] = await db.execute(sql)
        return rows
    } catch(err) {
        console.log(err)
    }
}

// 2. Get user by ID
async function getUserById(userId) {
    try {
        const sql = "SELECT * FROM user WHERE user_id = ?"
        const [rows] = await db.execute(sql, [userId])
        return rows
    } catch(err) {
        console.log(err)
    }
}

// 3. Get user by email
async function getUserByEmail(email) {
    try {
        const sql = "SELECT * FROM user WHERE email = ?"
        const [rows] = await db.execute(sql, [email])
        return rows
    } catch(err) {
        console.log(err)
    }
}

// 4. Create user
async function createUser(
    name,
    email,
    password,
    phone,
    designation,
    role
) {
    try {
        const sql = `INSERT INTO user
        (name, email, password, phone, designation, role)
        VALUES (?, ?, ?, ?, ?, ?)`

        const [result] = await db.execute(sql, [
            name,
            email,
            password,
            phone,
            designation,
            role
        ])

        return result.affectedRows

    } catch(err) {
        console.log(err)
    }
}

// 5. Update user
async function updateUser(
    userId,
    name,
    phone,
    designation
) {
    try {
        const sql = `UPDATE user
        SET name = ?, phone = ?, designation = ?
        WHERE user_id = ?`

        const [result] = await db.execute(sql, [
            name,
            phone,
            designation,
            userId
        ])

        return result.affectedRows

    } catch(err) {
        console.log(err)
    }
}

// 6. Update user status
async function updateUserStatus(userId, status) {
    try {
        const sql = `UPDATE user
        SET status = ?
        WHERE user_id = ?`

        const [result] = await db.execute(sql, [
            status,
            userId
        ])

        return result.affectedRows

    } catch(err) {
        console.log(err)
    }
}

// 7. Delete user
async function deleteUser(userId) {
    try {
        const sql = "DELETE FROM user WHERE user_id = ?"

        const [result] = await db.execute(sql, [userId])

        return result.affectedRows

    } catch(err) {
        console.log(err)
    }
}

// Main function
async function main() {
    try {

        // Get all users
        const rows = await getAllUsers()
        console.log("All Users:")
        console.log(rows)

        console.log("-----------------------------------")

        // Get user by ID
        const rows1 = await getUserById(101)
        console.log("User By ID:")
        console.log(rows1)

        console.log("-----------------------------------")

        // Get user by email
        const rows2 = await getUserByEmail(
            "nilesh@gmail.com"
        )

        console.log("User By Email:")
        console.log(rows2)

        console.log("-----------------------------------")

        // Create user
        /*
        const res0 = await createUser(
            "Sejal",
            "sejal@gmail.com",
            "Sejal@123",
            "8956231245",
            "Employee",
            "staff"
        )

        console.log("Rows affected after createUser():", res0)

        console.log("-----------------------------------")
        */

        // Update user
        const res = await updateUser(
            103,
            "Sejal",
            "5689231245",
            "Customer"
        )

        console.log("No. of rows affected after updateUser():", res)

        console.log("-----------------------------------")

        // Update user status
        const res1 = await updateUserStatus(104, "active")

        console.log("No. of rows affected after updateUserStatus():", res1)

        console.log("-----------------------------------")

        // Delete user
        /*
        const res2 = await deleteUser(104)

        console.log("No. of rows affected after deleteUser():", res2)

        console.log("-----------------------------------")
        */

    } catch(err) {
        console.log("ERROR:", err)
    } finally {
        await db.end()
    }
}

main()