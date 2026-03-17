import express from "express"
import cors from "cors"

const app = express()

app.use(cors())
app.use(express.json())

let students = []

app.post("/addStudent",(req,res)=>{
students.push(req.body)
res.send("Student Added")
})

app.get("/students",(req,res)=>{
res.json(students)
})

app.listen(5000,()=>{
console.log("Server running on port 5000")
})