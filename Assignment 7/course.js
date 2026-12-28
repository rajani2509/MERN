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

// 1. Get all courses
async function getAllCourses() {
    try {
        const sql = "SELECT * FROM courses"
        const [rows] = await db.execute(sql)
        return rows
    } catch(err) {
        console.log(err)
    }
}

// 2. Get course by ID
async function getCourseById(courseId) {
    try {
        const sql = "SELECT * FROM courses WHERE course_id = ?"
        const [rows] = await db.execute(sql, [courseId])
        return rows
    } catch(err) {
        console.log(err)
    }
}

// 3. Create course
async function createCourse(
    courseName,
    description,
    startDate,
    endDate,
    totalPlannedHours
) {
    try {
        const sql = `INSERT INTO courses
        (course_name, description, start_date,
        end_date, total_planned_hours)
        VALUES (?, ?, ?, ?, ?)`

        const [result] = await db.execute(sql, [
            courseName,
            description,
            startDate,
            endDate,
            totalPlannedHours
        ])

        return result.affectedRows

    } catch(err) {
        console.log(err)
    }
}

// 4. Update course status
async function updateCourseStatus(courseId, status) {
    try {
        const sql = `UPDATE courses
        SET status = ?
        WHERE course_id = ?`

        const [result] = await db.execute(sql, [
            status,
            courseId
        ])

        return result.affectedRows

    } catch(err) {
        console.log(err)
    }
}

// 5. Delete course
async function deleteCourse(courseId) {
    try {
        const sql = "DELETE FROM courses WHERE course_id = ?"

        const [result] = await db.execute(sql, [courseId])

        return result.affectedRows

    } catch(err) {
        console.log(err)
    }
}

// 6. Get courses by status
async function getCoursesByStatus(status) {
    try {
        const sql = "SELECT * FROM courses WHERE status = ?"
        const [rows] = await db.execute(sql, [status])
        return rows
    } catch(err) {
        console.log(err)
    }
}

// Main function
async function main() {
    try {

        // Get all courses
        const rows = await getAllCourses()
        console.log("All Courses:")
        console.log(rows)

        console.log("-----------------------------------")

        // Get course by ID
        const rows1 = await getCourseById(101)
        console.log("Course By ID:")
        console.log(rows1)

        console.log("-----------------------------------")

        // Create course
        /*
        const rows2 = await createCourse(
            "Agentic AI",
            "Generative AI",
            "2026-12-14",
            "2027-01-08",
            180
        )

        if(rows2 === 1)
            console.log("Course Created")
        else
            console.log("Course Not Created")

        console.log("-----------------------------------")
        */

        // Update course status
        const row3 = await updateCourseStatus(
            101,
            "completed"
        )

        console.log(
            `No. of rows affected after update status: ${row3}`
        )

        console.log("-----------------------------------")

        // Delete course
        /*
        const row4 = await deleteCourse(103)

        console.log(
            `No. of rows affected after delete: ${row4}`
        )

        console.log("-----------------------------------")
        */

        // Get courses by status
        const row5 = await getCoursesByStatus("ongoing")
        console.log("Courses By Status:")
        console.log(row5)

        console.log("-----------------------------------")

    } catch(err) {
        console.log(err)
    } finally {
        await db.end()
    }
}

main()