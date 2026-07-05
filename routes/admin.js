const { Router } = require("express")
const adminRouter = Router()
const jwt = require("jsonwebtoken")
const {JWT_Admin_SECRET} = require("../config")
const {adminModel} = require("../db");
const { adminmiddleware } = require("../middleware/admin");
const { courseModel } = require("../db");
//jsonwebtoken,bcrypt,zod

adminRouter.post("/signup",async(req,res)=>{
    const {email,password,firstName,lastname} = req.body;//hash password also add zod validation
    //put inside catch
    await adminModel.create({
        email:email,
        password: password,
        firstName: firstName,
        lastname:lastname
    })
    res.json({
        message : "signup endpoint"
    })
});

adminRouter.post("/signin",async(req,res)=>{
    const {email,password} = req.body;
    //use bcrypt login hashing 
    const admin = await adminModel.findOne({
        email:email,
        password:password
    }) //give []
    if(admin){
        const token = jwt.sign({
            id:admin._id
        },JWT_Admin_SECRET)
        //do cookie logic

        res.json({
            token: token
        })
    }else{
        res.status(403).json({
            message: "admin not found "
        })
    }
});

adminRouter.post("/course",adminmiddleware,async(req,res)=>{
    const adminId = req.userId;

    const {title, description, imageUrl, price} = req.body;
    const course = await courseModel.create({
        title,
        description,
        imageUrl,
        price,
        creatorId: adminId
    })
    res.json({
        message: "signup endpoint",
        courseId: course.id
    })
});

adminRouter.put("/course",adminmiddleware, async(req,res)=>{ // edit the course
    const adminId = req.userId;

    const {title, description, imageUrl, price,courseId} = req.body;
    const course = await courseModel.updateOne({
        _id: courseId,
        creatorId: adminId
    },{
        title,
        description,
        imageUrl,
        price,
    })
    res.json({
        message: "course updated",
        courseId: course.id
    })
});

adminRouter.get("/course/bulk",adminmiddleware, async(req,res)=>{ // get the course
    const adminId = req.userId;

    const {title, description, imageUrl, price,courseId} = req.body;
    const courses = await courseModel.find({
        creatorId: adminId
    })
    res.json({
        message: "course updated",
        courses
    })
});

module.exports={
    adminRouter: adminRouter
}