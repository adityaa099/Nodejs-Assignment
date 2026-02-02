const fs = require('fs');
const path = require('path');
const express = require('express');

const app = express();
app.use(express.json());

const FILE = "studentData.json";

function readStudents(){
    const data = fs.readFileSync(FILE,"utf-8");
        return JSON.parse(data);
    
}

function writeStudents(data){
    fs.writeFileSync(FILE,JSON.stringify(data,null,2));
}


app.post("/students",(req,res)=>{
    const student = readStudents();
    const newStudent = {
        id:req.body.id,
        name: req.body.name,
        email:req.body.email,
        course:req.body.course
    };

    student.push(newStudent);
    writeStudents(student);
    res.status(200).json(newStudent);
})

app.get("/students",(req,res)=>{
    const student = readStudents();
    res.status(200).json(student);
})

app.get("/students/:id",(req,res)=>{
    const student = readStudents();
    const s = student.find(i=>i.id == req.params.id);

    if(!s){
        return res.status(404).json({
            message:"failure! Student not found"
        })
    }
    res.status(200).json({
        success:true,
        body:s
    })


})

app.put("/students/:id",(req,res)=>{
    const students = readStudents();
    const id = req.params.id;
    const st = students.findIndex(u=>u.id == id);


    if (st === -1) {
        return res.status(404).json({
             message: "Student not found" 
        });
    }

    students[st]={...students[st],...req.body};
    writeStudents(students);
    res.status(200).json(students[st]);
})

app.delete("/students/:id",(req,res)=>{
    const students = readStudents();
    const filtered = students.filter(s=>s.id != req.params.id);

    writeStudents(filtered);
    res.json({
        message:"Student deleted successfully"
    });
});




app.listen(3000,()=>{
    console.log("Server running at port no 3000");
})