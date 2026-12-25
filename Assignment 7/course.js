const mysql = require("mysql2/promise")
const dotenv = require("dotenv")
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

async function getAllCourses(){
    try{
        const sql = "select * from courses"
        const [rows]  = await db.execute(sql)
        return rows
    } catch(err){
        console.log(err)
    }
}

async function getCourseById(courseId){
    try{
        const sql = "select * from courses where course_id = ?"
        const [rows] = await db.execute(sql,[courseId])
        return rows
    }catch (err){
        console.log(err)
    }
}

async function createCoursecourse(courseName, description,startDate,endDate,totalPlannedHours) {
    try{
        const sql = "insert into courses (course_name,description,start_date,end_date,total_planned_hours) values (?,?,?,?,?)"
        const [rows] = awaitdb.execute(sql,[courseName, description, startDate,endDate, totalPlannedHours])
        return rows.affectedRows
    }catch{
        console.log(err)
    }
    
}
async function updateCourseStatus(courseId,startDate){
    try{
        const sql = "update courses set status =? "
        const [reslt] =awaitdb.execute(sql,[status,courseId])
        return resourceLimits.affectedRows
    }catch(err){
        consolelog(err)
    }
}
async function deleteCourse(courseId){
    try{
        const sql = "Delete from courses where course_id = ?"
        const [rows] = await db.execute(sql,[courseId])
    }catch(err){
        console.log(err)
    }
}

async function getCoursesByStatus(status) {
    try {
       
        const sql = "SELECT * FROM courses WHERE status = ?"
        const [rows] = await db.execute(sql,[status])
        return rows
    } catch (error) {
        console.log(error)
    }    
}

async function main() {
    try{

        const rows = await getAllCourses()
        console.log(rows)

        console.log("-----------------------------------------------------------------------------")
        console.log("-----------------------------------------------------------------------------")

        const rows1 = await getCourseById(101)
        console.log(rows1)

        console.log("-----------------------------------------------------------------------------")
        console.log("-----------------------------------------------------------------------------")

        // const rows2 = await createCourse('Agentic AI','Generative AI','2026-12-14','2027-01-08',180)
        // if(rows == 1)
        //     console.log("Course Created")
        // else
        //     console.log("Course Not Created")

        // console.log("-----------------------------------------------------------------------------")
        // console.log("-----------------------------------------------------------------------------")

        const row3 = await updateCourseStatus(101,'Completed')
        console.log(`No of rows afected ${row3} after update status`)

        console.log("-----------------------------------------------------------------------------")
        console.log("-----------------------------------------------------------------------------")

        const row4 = await deleteCourse(103)
        console.log(`No. of rows affected ${row4} after delete`)

        console.log("-----------------------------------------------------------------------------")
        console.log("-----------------------------------------------------------------------------")

        const row5 = await getCoursesByStatus('ongoing')
        console.log(row5)

        console.log("-----------------------------------------------------------------------------")
        console.log("-----------------------------------------------------------------------------")

    } catch(err){
        console.log(err)
    }
    finally{
        await db.end()
    }
}

main()