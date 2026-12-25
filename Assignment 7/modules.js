const mysql = require ("mysql2/promise")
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

async function getAllModules(){
    try{
        const sql = "select * from modules"
        const [rows] = await db.execute(sql)
        return rows
    }catch(err){
        console.log(err)
    }
}

async function getModulesByCourse(courseId) {
    try{

        const sql = "SELECT * FROM modules WHERE course_id = ?"
        const [rows] = await db.execute(sql,[courseId])
        return rows
    } catch(err){
        console.log(err)
    }
    
}

async function createModule(courseId, moduleName,description, plannedHours){

    try{
        const sql = "INSERT INTO modules (course_id,module_name,description,planned_hours) VALUES(?,?,?,?)";
        const [rows] = await db.execute(sql,[courseId, moduleName,description, plannedHours])
        return rows.insertId;
    } catch(err){
        console.log(err)
    }    
}

async function updateModule(moduleId, moduleName,description, plannedHours) {
    try{
        const sql = "UPDATE modules SET module_name=?,description=?,planned_hours=? WHERE module_id = ?"
        const [reslt] = await db.execute(sql,[moduleName,description, plannedHours,moduleId])
        return reslt.affectedRows
    }catch(err){
        console.log(err)
    }
}
async function updateModuleStatus(moduleId, status) {
    try{

        const sql = "UPDATE modules SET status = ? WHERE module_id = ?"
        const [row] = await db.execute(sql,[status,moduleId])
        return row.affectedRows
    }catch(err){
        console.log(err)
    }
}


async function deleteModule(moduleId) {
    try {
       
        const sql = "DELETE FROM modules WHERE module_id = ?"
        const [rows] = await db.execute(sql,[moduleId])
        return rows.affectedRows
    } catch (error) {
        console.log(error)
    }    
}
async function main() {
    try{

        const rows = await getAllModules()
        console.log(rows)

        console.log("-----------------------------------------------------------------------------")
        console.log("-----------------------------------------------------------------------------")

        const rows1 = await getModuleById(11)
        console.log(rows1)

        console.log("-----------------------------------------------------------------------------")
        console.log("-----------------------------------------------------------------------------")

        const row7 = await getModulesByCourse(101)
        console.log(row7)

        console.log("-----------------------------------------------------------------------------")
        console.log("-----------------------------------------------------------------------------")

        // const rows2 = await createModule(101, "Operating Systems & Linux", "Process management, memory allocation, shell scripting, and Linux file systems.", 35);
        // console.log(`New Module Id: ${rows2}`)

        // console.log("-----------------------------------------------------------------------------")
        // console.log("-----------------------------------------------------------------------------")

        const row3 = await updateModule(11, "Advanced Operating Systems & Linux", "Kernel architecture, process scheduling, memory management, and shell scripting.", 40)
        console.log(`No of rows afected ${row3} after update`)

        console.log("-----------------------------------------------------------------------------")
        console.log("-----------------------------------------------------------------------------")

        const row4 = await updateModuleStatus(12,'Completed')
        console.log(`No. of rows affected ${row4} after update status`)

        console.log("-----------------------------------------------------------------------------")
        console.log("-----------------------------------------------------------------------------")

        const row5 = await deleteModule(19)
        console.log(`No. of rows affected ${row5} after delete`)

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