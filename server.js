const express=require("express");
const path=require("path");
const mysql=require("mysql2");

const app=express();
const PORT=4000;
app.use(express.json());
app.use(express.urlencoded({extended:true}));

const db=mysql.createConnection({
  host:"localhost",
  user:"root",
  password:"",
  database:"student_db"
});
db.connect((err)=>{
    if(err){
        console.log("Databse connection failed",err.message);
    }else{
        console.log("Database connected successfully");
    }
});
app.get("/",(req,res)=>{
    res.sendFile(path.join(__dirname,"index.html"));
});
app.get("/script.js",(req,res)=>{
    res.sendFile(path.join(__dirname,"script.js"));
}); 
app.get("/style.css",(req,res)=>{
    res.sendFile(path.join(__dirname,"style.css"));
});
// add a new student record to the database
app.post("/add-student",(req,res)=>{
    const {fullname,email,course}=req.body;
    const sql="INSERT INTO  students (fullname,email,course) VALUES (?,?,?)";
    db.query(sql,[fullname,email,course],(err,result)=>{
       if(err){
        console.log("Error inserting data",err);
        res.status(500).json({
           message:"Error inserting data"
        });
       }
       else{
        res.status(201).json({
            message:"student recorded add sucessfully",
            StudentId:result.insertId
        });

       }
    });
});
//Read all students
app.get("/students",(req,res)=>{
    const sql="SELECT * FROM students";
    db.query(sql,(err,result)=>{
        if(err){
            console.log("Error fetching data",err);
            res.status(500).json({
                message:"Error fetching data"
            });

        }
        else{
            res.status(201).json({
                message:"student recored feteched sucessfully",
                students:result
            });
        }
    })

});
//update student records
app.put("/students/:id",(req,res)=>{
    const {fullname,email,course}=req.body;
    const studentId=req.params.id;
    const sql="UPDATE students SET fullname=?,email=?,course=? WHERE id=?";
    db.query(sql,[fullname,email,course,studentId],(err,result)=>{
        if(err){
            console.log("Error updating data",err);
            res.status(500).json({
                message:"Error updating data"
            });
        }
        else{
            res.status(200).json({
                message:"student record updated successfully"
            });
        }
    });
});
//delete students record
app.delete("/students/:id",(req,res)=>{
     const studentId=req.params.id;
     const sql="DELETE FROM students WHERE id=?";
     db.query(sql,[studentId],(err,result)=>{
        if(err){
            console.log("Error deleting data",err);
            res.status(500).json({
                message:"Error deleting data"
            });

        }
          if (result.affectedRows === 0) {
            return res.status(404).json({
                message: "Student not found"
            });
        }
        else{
            console.log("student recored deleted successfully");
            res.status(200).json({
                message:"student recorde deleted sucessfully"
            });
        }
     });
});

app.listen(PORT,()=>{
    console.log(`server is running on port ${PORT}`);
});