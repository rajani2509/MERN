const express = require("require")
const db = require("./db")
const router = express.router()
const jwt = require('jsonwebtoken')
require ("dotenv").config()
const {success,error} = require("./utils")
const { route } = require("./books")
const { request } = require("express")

route.post("/signin",async(req ,res)=>{
    const{email,password} = req.body
    const sql = "select * from uses where email=?"
    const [rows] = await db.execute(sql,[email])
    if (rows.length = 0){
        res.json("Invalid email or passward")
    }
    const user = rows[0]
    if (user.passwd === password)
    {
        const token = jwt.sign({id:user.id,role:user.role},process.env.JWT_SECRET)
        res.json(success({token,id:user.id,name:user.name,email:user.email}))
    }else{
        res.json(error("Invalid email or password"))
    }
})
module.exports = router