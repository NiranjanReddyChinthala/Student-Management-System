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

cb(null,"uploads/");
app.use("uploads", express.static("uploads"));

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

const upload = multer({
    storage: storage
});

app.get('/students',(req,res)=>{
    console.log("Default Route");
    db.query('select * from students',(err,result)=>{
        if(err){
            console.log("Error occured",err);
            return
        }
        console.log('Data:',result);
        res.send(result);
    })
});
app.get('/faculty',(req,res)=>{
    db.query('select * from faculty',(err,result)=>{
        if(err){
            console.log("Error occured",err);
            return
        }
        console.log(result);
        res.send(result);
    });
});
app.get('/libraryBooks',(req,res)=>{
    db.query('select * from library',(err,result)=>{
        if(err){
            console.log("Error occured",err);
            return
        }
        console.log(result);
        res.send(result);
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
    const imagePath = "uploads/" + req.file.filename;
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
    const imagePath = "uploads/" + req.file.filename;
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
    const imagePath = "uploads/" + req.file.filename;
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
    const imagePath = "uploads/" + req.file.filename;
    const sql = `update students set Name='${Name}', RollNo='${RollNo}', Course='${Course}', Department='${Department}', Year='${Year}', Email='${Email}', PhoneNo='${PhoneNo}', Password='${Password}', image='${imagePath}' where id=${req.body.value};`;
    db.query(sql,(err, result) => {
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
    const imagePath = "uploads/" + req.file.filename;
    const sql = `update faculty set Name='${Name}', Department='${Department}', Email='${Email}', PhoneNo='${PhoneNo}', Password='${Password}', image='${imagePath}' where id=${req.body.value};`;
    db.query(sql,(err, result) => {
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
    const imagePath = "uploads/" + req.file.filename;
    const sql = `update library set Name='${Name}', Code='${Code}', TotalBooks='${TotalBooks}', PhoneNo='${PhoneNo}', image='${imagePath}' where id=${req.body.value};`;
    db.query(sql,(err, result) => {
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
