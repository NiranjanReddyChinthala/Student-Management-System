const express = require("express");
const cors = require('cors')
const app = express();
const mysql = require("mysql2");
require("dotenv").config();
const multer = require("multer");
const path = require("path");
require("dotenv").config();

app.use(cors());
app.use(express.json());

<<<<<<< HEAD
=======
cb(null,"uploads/");
app.use("uploads", express.static("uploads"));

>>>>>>> 4c2108cdee6e6f6cbc0d9cf13efc0d8800f3c834
const db = mysql.createConnection({
    host: process.env.DB_HOST,
    port:process.env.DB_PORT,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    ssl:{
        rejectUnauthorized:false
    }
});
db.connect((err)=>{
    if(err){
        console.log("Error connecting to the database",err);
        return
    }
    console.log("connected with database");
});
const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, "uploads/");
    },
    filename: function (req, file, cb) {
        const uniqueName = Date.now() + path.extname(file.originalname);
        cb(null, uniqueName);
    }
});

app.get('/students',(req,res)=>{
    console.log("Default Route");
    db.query('select * from students',(err,result)=>{
        if(err){
            console.log("Error occured",err);
            return
        }
        const students = result.map(student => ({...student,image: student.image ? student.image.toString("base64"): null }));
        res.json(students);

    })
});
app.get('/faculty',(req,res)=>{
    db.query('select * from faculty',(err,result)=>{
        if(err){
            console.log("Error occured",err);
            return
        }
        const faculty = result.map(facultys => ({...facultys,image: facultys.image ? facultys.image.toString("base64"): null }));
        res.json(faculty);
    });
});
app.get('/libraryBooks',(req,res)=>{
    db.query('select * from library',(err,result)=>{
        if(err){
            console.log("Error occured",err);
            return
        }
        const libraryBooks = result.map(libraryBook => ({...libraryBook,image: libraryBook.image ? libraryBook.image.toString("base64"): null }));
        res.json(libraryBooks);
    });
});
app.get('/Mess',(req,res)=>{
    db.query('select * from message',(err,result)=>{
        if(err){
            console.log("Error occured",err);
            return
        }
        console.log(result);
        res.send(result);
    });
});

const upload = multer({
    storage: multer.memoryStorage()
});

app.post("/upload", upload.single("image"), (req, res) => {
    const Name = req.body.Name;
    const RollNo = req.body.RollNo;
    const Course = req.body.Course;
    const Department = req.body.Department;
    const Year = req.body.Year;
    const Email = req.body.Email;
    const PhoneNo = req.body.PhoneNo;
    const Password = req.body.Password;
    if (!req.file) {
        return res.status(400).json({
            message: "Image select cheyyandi"
        });
    }
    const imagePath = req.file.buffer;
    const sql = `INSERT INTO students (Name,RollNo,Course,Department,Year,Email,PhoneNo,Password,image) VALUES (?,?,?,?,?,?,?,?,?)`;
    db.query(sql, [Name,RollNo,Course,Department,Year,Email,PhoneNo,Password,imagePath], (err, result) => {
        if (err) {
            console.log("student details",err);
            return res.status(500).json({
                message: "Database error"
            });
        }
        res.json({
            message: "Image uploaded successfully",
            id: result.insertId,
            image: imagePath
        });
    });
});
app.post("/Faculty", upload.single("image"), (req, res) => {
    const Name = req.body.Name;
    const Department = req.body.Department;
    const Email = req.body.Email;
    const PhoneNo = req.body.PhoneNo;
    const Password = req.body.Password;
    if (!req.file) {
        return res.status(400).json({
            message: "Image select cheyyandi"
        });
    }
    const imagePath =req.file.buffer;
    const sql = `INSERT INTO faculty (Name,Department,Email,PhoneNo,Password,image) VALUES (?,?,?,?,?,?)`;
    db.query(sql, [Name,Department,Email,PhoneNo,Password,imagePath], (err, result) => {
        if (err) {
            console.log(err);
            return res.status(500).json({
                message: "Database error"
            });
        }
        res.json({
            message: "Image uploaded successfully",
            id: result.insertId,
            image: imagePath
        });
    });
});
app.post("/Library", upload.single("image"), (req, res) => {
    const Name = req.body.Name;
    const Code = req.body.Code;
    const TotalBooks = req.body.TotalBooks;
    const PhoneNo = req.body.PhoneNo;
    if (!req.file) {
        return res.status(400).json({
            message: "Image select cheyyandi"
        });
    }
    const imagePath =req.file.buffer;
    const sql = `INSERT INTO library (Name,Code,TotalBooks,PhoneNo,image) VALUES (?,?,?,?,?)`;
    db.query(sql, [Name,Code,TotalBooks,PhoneNo,imagePath], (err, result) => {
        if (err) {
            console.log(err);
            return res.status(500).json({
                message: "Database error"
            });
        }
        res.json({
            message: "Image uploaded successfully",
            id: result.insertId,
            image: imagePath
        });
    });
});
app.post("/Message",(req,res)=>{
    console.log(req.body)
    db.query(`insert into message (sender,receiver,message) values ('${req.body.sender}','${req.body.receiver}','${req.body.message}');`,(err,result)=>{
        if(err){
            console.log("Error occuned ",err);
        }
        console.log("succesfuly");
    });
});
app.put("/Update", upload.single("image"), (req, res) => {
    console.log(req.body)
    const Name = req.body.Name;
    const RollNo = req.body.RollNo;
    const Course = req.body.Course;
    const Department = req.body.Department;
    const Year = req.body.Year;
    const Email = req.body.Email;
    const PhoneNo = req.body.PhoneNo;
    const Password = req.body.Password;
    if (!req.file) {
        return res.status(400).json({
            message: "Image select cheyyandi"
        });
    }
    const imagePath = req.file.buffer;
    const sql = `update students set Name=?, RollNo=?, Course=?, Department=?, Year=?, Email=?, PhoneNo=?, Password=?, image=? where id=${req.body.value};`;
    db.query(sql,[Name,RollNo,Course,Department,Year,Email,PhoneNo,Password,imagePath],(err, result) => {
        if (err) {
            console.log("student details update",err);
            return res.status(500).json({
                message: "Database error"
            });
        }
        res.json({
            message: "Image uploaded successfully",
            id: result.insertId,
            image: imagePath
        });
    });
});
app.put("/PUTFaculty", upload.single("image"), (req, res) => {
    const Name = req.body.Name;
    const Department = req.body.Department;
    const Email = req.body.Email;
    const PhoneNo = req.body.PhoneNo;
    const Password = req.body.Password;
    if (!req.file) {
        return res.status(400).json({
            message: "Image select cheyyandi"
        });
    }
    const imagePath = req.file.buffer;
    const sql = `update faculty set Name=?, Department=?, Email=?, PhoneNo=?, Password=?, image=? where id=${req.body.value};`;
    db.query(sql,[Name,Department,Email,PhoneNo,Password,imagePath],(err, result) => {
        if (err) {
            console.log(err);
            return res.status(500).json({
                message: "Database error"
            });
        }
        res.json({
            message: "Image uploaded successfully",
            id: result.insertId,
            image: imagePath
        });
    });
});
app.put("/EditBook", upload.single("image"), (req, res) => {
    const Name = req.body.Name;
    const Code = req.body.Code;
    const TotalBooks = req.body.TotalBooks;
    const PhoneNo = req.body.PhoneNo;
    if (!req.file) {
        return res.status(400).json({
            message: "Image select cheyyandi"
        });
    }
    const imagePath = req.file.buffer;
    const sql = `update library set Name=?, Code=?, TotalBooks=?, PhoneNo=?, image=? where id=${req.body.value};`;
    db.query(sql,[Name,Code,TotalBooks,PhoneNo,imagePath],(err, result) => {
        if (err) {
            console.log(err);
            return res.status(500).json({
                message: "Database error"
            });
        }
        res.json({
            message: "Image uploaded successfully",
            id: result.insertId,
            image: imagePath
        });
    });
});
app.delete('/Delete',(req,res)=>{
    console.log("ufghdfjkgbfhuihdfighgjngkj",req.body)
    db.query(`delete from students where id=${req.body.value};`,(err,results)=>{
        if(err){
            console.log("Error occured",err);
            return
        }
        console.log("created succesfully");
    });
});
const PORT = process.env.PORT || 3000;
app.listen(PORT,'0.0.0.0',()=>{
    console.log(`server started running on port ${PORT}`);
});
