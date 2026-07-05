const {Router} = require("express")
const {usermiddleware} = require("../middleware/user");
const {purchaseModel, courseModel} = require("../db")
const courseRouter = Router()

courseRouter.post("/purchase",usermiddleware, async(req,res)=>{
    const userId = req.userId;
    const courseId = req.body.courseId;

    //shoul check whether user paid the price
    await purchaseModel.create({
        userId,
        courseId
    })
    res.json({
        message : "you have successfully add the course"
    })
});

courseRouter.get("/preview", async(req,res)=>{

    const courses = await courseModel.find({})
    res.json({
        courses
    })
});

module.exports={
    courseRouter: courseRouter
}